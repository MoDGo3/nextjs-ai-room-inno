import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import prisma from "@/lib/prisma";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

  const [
    totalUsers,
    thisMonthItems,
    lastMonthItems,
    usersThisMonth,
    usersLastMonth,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.orderItem.findMany({
      where: { order: { date: { gte: startOfThisMonth } } },
      select: { price: true, quantity: true },
    }),
    prisma.orderItem.findMany({
      where: {
        order: { date: { gte: startOfLastMonth, lte: endOfLastMonth } },
      },
      select: { price: true, quantity: true },
    }),
    prisma.user.count({ where: { createdAt: { gte: startOfThisMonth } } }),
    prisma.user.count({ where: { createdAt: { gte: startOfLastMonth, lte: endOfLastMonth } } }),
  ]);

  const calcRevenue = (items: { price: unknown; quantity: number }[]) =>
    items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);

  const thisRevenue = calcRevenue(thisMonthItems);
  const lastRevenue = calcRevenue(lastMonthItems);
  const thisOrders = thisMonthItems.length;
  const lastOrders = lastMonthItems.length;

  const pctChange = (curr: number, prev: number) =>
    prev === 0 ? (curr > 0 ? 100 : 0) : ((curr - prev) / prev) * 100;

  return NextResponse.json({
    totalRevenue: thisRevenue,
    totalOrders: thisOrders,
    totalUsers,
    revenueChange: pctChange(thisRevenue, lastRevenue),
    ordersChange: pctChange(thisOrders, lastOrders),
    usersChange: pctChange(usersThisMonth, usersLastMonth),
  });
}
