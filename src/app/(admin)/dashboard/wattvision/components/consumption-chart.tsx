"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { MeterReadingPoint } from "@/lib/wattvision-types";

function formatWatts(value: number): string {
  return `${value.toLocaleString("es-BO")} W`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("es-BO", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-[#2C2C2E] bg-[#1E1E1E] p-3 shadow-xl">
      <p className="text-xs text-[#98989D]">{formatDate(label ?? "")}</p>
      <p className="mt-1 font-mono text-sm font-bold text-[#00E5FF]">
        {formatWatts(payload[0].value)}
      </p>
    </div>
  );
}

interface ConsumptionChartProps {
  data: MeterReadingPoint[];
}

export default function ConsumptionChart({ data }: ConsumptionChartProps) {
  if (!data.length) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm text-[#98989D]">
        No hay datos de consumo
      </div>
    );
  }

  return (
    <div className="h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="wattsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2C2C2E" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={formatDate}
            className="text-xs"
            tick={{ fill: "#98989D" }}
            stroke="#2C2C2E"
          />
          <YAxis
            tickFormatter={(v: number) => `${v}`}
            className="text-xs"
            tick={{ fill: "#98989D" }}
            stroke="#2C2C2E"
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="watts"
            stroke="#00E5FF"
            fill="url(#wattsGradient)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
