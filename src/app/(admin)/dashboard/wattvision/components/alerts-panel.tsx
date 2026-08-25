"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import type { AlertItem } from "@/lib/wattvision-types";
import { RiAlertLine, RiFlashlightLine } from "@remixicon/react";

function formatTime(timestamp: string): string {
  return new Date(timestamp).toLocaleString("es-BO", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function AlertRow({ alert }: { alert: AlertItem }) {
  const isPeak = alert.type === "peak";

  return (
    <div
      className={cn(
        "border-l-4 py-3 px-4",
        isPeak
          ? "border-l-[#FF453A] bg-[#3A1C1C]"
          : "border-l-[#FFD60A] bg-[#3A341C]"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          {isPeak ? (
            <RiFlashlightLine className="mt-0.5 size-4 shrink-0 text-[#FF453A]" />
          ) : (
            <RiAlertLine className="mt-0.5 size-4 shrink-0 text-[#FFD60A]" />
          )}
          <p
            className={cn(
              "text-sm",
              isPeak ? "text-[#FF453A]" : "text-[#FFD60A]"
            )}
          >
            {alert.message}
          </p>
        </div>
        <span className="shrink-0 font-mono text-xs text-[#98989D]">
          {alert.watts.toLocaleString("es-BO")}W
        </span>
      </div>
      <p className="mt-1 pl-6 text-xs text-[#98989D]">
        {formatTime(alert.timestamp)}
      </p>
    </div>
  );
}

interface AlertsPanelProps {
  alerts: AlertItem[];
  loading?: boolean;
}

export default function AlertsPanel({ alerts, loading }: AlertsPanelProps) {
  return (
    <Card className="border-[#2C2C2E] bg-[#1E1E1E]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-[#98989D]">
            Alertas
          </CardTitle>
          <span className="rounded-full bg-[#FF453A]/10 px-2 py-0.5 text-xs font-medium text-[#FF453A]">
            {alerts.length}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Spinner className="size-5 text-[#00E5FF]" />
          </div>
        ) : alerts.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#98989D]">
            No hay alertas recientes
          </p>
        ) : (
          <div className="max-h-[400px] space-y-2 overflow-y-auto">
            {alerts.map((alert) => (
              <AlertRow key={alert.id} alert={alert} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
