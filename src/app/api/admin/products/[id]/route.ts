import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import prisma from "@/lib/prisma";
import { productSchema } from "@/lib/schemas/product";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const parsed = productSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  try {
    const product = await prisma.product.update({
      where: { id: Number(id) },
      data: parsed.data,
      include: { category: true },
    });
    return NextResponse.json(product);
  } catch {
    return NextResponse.json(
      { error: "ไม่พบสินค้าที่ต้องการแก้ไข" },
      { status: 404 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const orderItemCount = await prisma.orderItem.count({
    where: { productId: Number(id) },
  });

  if (orderItemCount > 0) {
    return NextResponse.json(
      { error: "ไม่สามารถลบสินค้าที่มีคำสั่งซื้ออ้างอิงอยู่ได้" },
      { status: 400 }
    );
  }

  await prisma.product.delete({ where: { id: Number(id) } });

  return NextResponse.json({ success: true });
}
