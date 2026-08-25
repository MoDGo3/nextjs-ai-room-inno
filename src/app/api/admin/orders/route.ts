import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") ?? "10", 10)));

  const orders = await prisma.order.findMany({
    take: limit,
    orderBy: { id: "desc" },
    include: { customer: { select: { name: true } } },
  });

  return NextResponse.json(
    orders.map((o) => ({
      id: o.id,
      customerName: o.customer?.name ?? "—",
      total: Number(o.totalAmount ?? 0),
      status: o.status ?? "pending",
      createdAt: (o.date ?? new Date(0)).toISOString(),
    }))
  );
}
