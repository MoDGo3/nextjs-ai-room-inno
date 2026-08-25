import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

const METER_ID = "METER-001";
const READING_INTERVAL_MINUTES = 15;

function randomWatts(base: number, variance: number): number {
  return Math.max(0, Math.round(base + (Math.random() - 0.5) * variance));
}

function wattsToKwh(watts: number, minutes: number): number {
  return Number(((watts * minutes) / 60 / 1000).toFixed(4));
}

function kwhToBs(kwh: number): number {
  const RATE_PER_KWH = 0.72;
  return Number((kwh * RATE_PER_KWH).toFixed(2));
}

async function main() {
  console.log("Seeding meter readings...");

  await prisma.alert.deleteMany();
  await prisma.meterReading.deleteMany();

  const now = new Date();
  const startDate = new Date(now);
  startDate.setDate(startDate.getDate() - 30);
  startDate.setHours(0, 0, 0, 0);

  const readings: {
    meterId: string;
    timestamp: Date;
    watts: number;
    kwh: number;
    costBs: number;
  }[] = [];

  const alerts: {
    meterId: string;
    type: string;
    message: string;
    watts: number;
    timestamp: Date;
  }[] = [];

  const cursor = new Date(startDate);

  while (cursor <= now) {
    const hour = cursor.getHours();
    let baseWatts: number;

    if (hour >= 0 && hour < 6) {
      baseWatts = 80;
    } else if (hour >= 6 && hour < 9) {
      baseWatts = 350;
    } else if (hour >= 9 && hour < 17) {
      baseWatts = 500;
    } else if (hour >= 17 && hour < 21) {
      baseWatts = 700;
    } else {
      baseWatts = 200;
    }

    const watts = randomWatts(baseWatts, baseWatts * 0.4);
    const kwh = wattsToKwh(watts, READING_INTERVAL_MINUTES);
    const costBs = kwhToBs(kwh);

    readings.push({
      meterId: METER_ID,
      timestamp: new Date(cursor),
      watts,
      kwh,
      costBs,
    });

    if (watts > 1200) {
      alerts.push({
        meterId: METER_ID,
        type: "peak",
        message: `Pico de consumo detectado: ${watts}W`,
        watts,
        timestamp: new Date(cursor),
      });
    } else if (hour >= 0 && hour < 6 && watts > 100) {
      alerts.push({
        meterId: METER_ID,
        type: "vampire",
        message: `Consumo nocturno inusual: ${watts}W (posible aparato "vampiro")`,
        watts,
        timestamp: new Date(cursor),
      });
    }

    cursor.setMinutes(cursor.getMinutes() + READING_INTERVAL_MINUTES);
  }

  const BATCH_SIZE = 500;
  for (let i = 0; i < readings.length; i += BATCH_SIZE) {
    await prisma.meterReading.createMany({ data: readings.slice(i, i + BATCH_SIZE) });
  }
  for (let i = 0; i < alerts.length; i += BATCH_SIZE) {
    await prisma.alert.createMany({ data: alerts.slice(i, i + BATCH_SIZE) });
  }

  console.log(`Created ${readings.length} readings and ${alerts.length} alerts.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
