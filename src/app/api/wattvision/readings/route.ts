import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import type { MeterReadingPoint } from "@/lib/wattvision-types";

export const dynamic = "force-dynamic";

const METER_ID = "METER-001";

export async function GET(
  request: NextRequest
): Promise<NextResponse<MeterReadingPoint[]>> {
  const { searchParams } = request.nextUrl;
  const period = searchParams.get("period") ?? "24h";

  const now = new Date();
  const start = new Date(now);

  switch (period) {
    case "24h":
      start.setHours(start.getHours() - 24);
      break;
    case "7d":
      start.setDate(start.getDate() - 7);
      break;
    case "30d":
      start.setDate(start.getDate() - 30);
      break;
    default:
      start.setHours(start.getHours() - 24);
  }

  const readings = await prisma.meterReading.findMany({
    where: { meterId: METER_ID, timestamp: { gte: start } },
    orderBy: { timestamp: "asc" },
    select: { timestamp: true, watts: true, kwh: true, costBs: true },
  });

  const data: MeterReadingPoint[] = readings.map((r) => ({
    timestamp: r.timestamp.toISOString(),
    watts: r.watts,
    kwh: Number(r.kwh),
    costBs: Number(r.costBs),
  }));

  return NextResponse.json(data);
}
