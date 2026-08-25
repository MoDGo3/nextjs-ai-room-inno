import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import prisma from "@/lib/prisma";

function getDaysAgo(days: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(0, 0, 0, 0);
  return d;
}

export async function GET(request: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const period = searchParams.get("period") ?? "30d";

  const days = period === "7d" ? 7 : period === "90d" ? 90 : 30;
  const since = getDaysAgo(days);

  const items = await prisma.orderItem.findMany({
    where: { order: { date: { gte: since } } },
    select: { price: true, quantity: true, order: { select: { date: true } } },
  });

  // Group by date (YYYY-MM-DD)
  const map = new Map<string, number>();
  for (const item of items) {
    const key = (item.order.date ?? new Date(0)).toISOString().split("T")[0];
    const prev = map.get(key) ?? 0;
    map.set(key, prev + Number(item.price) * item.quantity);
  }

  // Fill missing dates with 0
  const result: { date: string; revenue: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    result.push({ date: key, revenue: map.get(key) ?? 0 });
  }

  return NextResponse.json(result);
}
