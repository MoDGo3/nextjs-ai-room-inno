"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { RiFlashlightLine, RiPlugLine, RiMoneyDollarCircleLine } from "@remixicon/react";

interface KPICardProps {
  title: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  status?: "live" | "warning" | "danger";
  loading?: boolean;
}

export function KPICard({ title, value, unit, icon, status, loading }: KPICardProps) {
  return (
    <Card className="border-[#2C2C2E] bg-[#1E1E1E]">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-[#98989D]">
            {title}
          </CardTitle>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex h-[40px] items-center">
            <Spinner className="size-5 text-[#00E5FF]" />
          </div>
        ) : (
          <div className="flex items-baseline gap-2">
            <span
              className={cn(
                "font-mono text-3xl font-bold tracking-tight",
                status === "danger"
                  ? "text-[#FF453A]"
                  : status === "warning"
                    ? "text-[#FFD60A]"
                    : "text-[#00E5FF]"
              )}
            >
              {value}
            </span>
            <span className="text-sm text-[#98989D]">{unit}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function KPIWatts({ watts, loading }: { watts: number; loading?: boolean }) {
  return (
    <KPICard
      title="Consumo Actual"
      value={watts.toLocaleString("es-BO")}
      unit="W"
      icon={<RiFlashlightLine className="size-5 text-[#00E5FF]" />}
      status={watts > 1200 ? "danger" : watts > 800 ? "warning" : "live"}
      loading={loading}
    />
  );
}

export function KPIKwh({ kwh, loading }: { kwh: number; loading?: boolean }) {
  return (
    <KPICard
      title="Hoy - kWh"
      value={kwh.toFixed(2)}
      unit="kWh"
      icon={<RiPlugLine className="size-5 text-[#00E5FF]" />}
      loading={loading}
    />
  );
}

export function KPICost({ bs, loading }: { bs: number; loading?: boolean }) {
  return (
    <KPICard
      title="Hoy - Costo"
      value={`Bs. ${bs.toFixed(2)}`}
      unit=""
      icon={<RiMoneyDollarCircleLine className="size-5 text-[#00E5FF]" />}
      loading={loading}
    />
  );
}
