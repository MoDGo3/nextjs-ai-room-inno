import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import type { AlertItem } from "@/lib/wattvision-types";

export const dynamic = "force-dynamic";

const METER_ID = "METER-001";

export async function GET(
  request: NextRequest
): Promise<NextResponse<AlertItem[]>> {
  const { searchParams } = request.nextUrl;
  const limit = Math.min(Number(searchParams.get("limit") ?? "20"), 100);

  const alerts = await prisma.alert.findMany({
    where: { meterId: METER_ID },
    orderBy: { timestamp: "desc" },
    take: limit,
  });

  const data: AlertItem[] = alerts.map((a) => ({
    id: a.id,
    meterId: a.meterId,
    type: a.type as AlertItem["type"],
    message: a.message,
    watts: a.watts,
    timestamp: a.timestamp.toISOString(),
    acknowledged: a.acknowledged,
  }));

  return NextResponse.json(data);
}
