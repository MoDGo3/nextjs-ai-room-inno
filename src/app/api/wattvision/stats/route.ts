import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import type { KPIStats } from "@/lib/wattvision-types";

export const dynamic = "force-dynamic";

const METER_ID = "METER-001";

export async function GET(): Promise<NextResponse<KPIStats>> {
  const now = new Date();
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);

  const latestReading = await prisma.meterReading.findFirst({
    where: { meterId: METER_ID },
    orderBy: { timestamp: "desc" },
  });

  const todayAgg = await prisma.meterReading.aggregate({
    where: { meterId: METER_ID, timestamp: { gte: startOfDay } },
    _sum: { kwh: true, costBs: true },
  });

  const currentWatts = latestReading?.watts ?? 0;
  const todayKwh = Number(todayAgg._sum.kwh ?? 0);
  const todayCostBs = Number(todayAgg._sum.costBs ?? 0);

  let status: KPIStats["status"] = "live";
  if (currentWatts > 1200) {
    status = "danger";
  } else if (currentWatts > 800) {
    status = "warning";
  }

  return NextResponse.json({ currentWatts, todayKwh, todayCostBs, status });
}
