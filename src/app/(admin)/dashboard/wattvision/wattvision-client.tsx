"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { KPIWatts, KPIKwh, KPICost } from "./components/kpi-card";
import AlertsPanel from "./components/alerts-panel";
import LiveIndicator from "./components/live-indicator";
import type { KPIStats, MeterReadingPoint, AlertItem, ChartPeriod } from "@/lib/wattvision-types";
import { RiRefreshLine } from "@remixicon/react";

const ConsumptionChart = dynamic(() => import("./components/consumption-chart"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[400px] items-center justify-center">
      <Spinner className="size-6 text-[#00E5FF]" />
    </div>
  ),
});

const PERIOD_OPTIONS: { value: ChartPeriod; label: string }[] = [
  { value: "24h", label: "24h" },
  { value: "7d", label: "7d" },
  { value: "30d", label: "30d" },
];

export default function WattVisionClient() {
  const [period, setPeriod] = useState<ChartPeriod>("24h");
  const [stats, setStats] = useState<KPIStats | null>(null);
  const [readings, setReadings] = useState<MeterReadingPoint[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [statsLoading, setStatsLoading] = useState(true);
  const [readingsLoading, setReadingsLoading] = useState(true);
  const [alertsLoading, setAlertsLoading] = useState(true);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setStatsLoading(true);
      setAlertsLoading(true);
      try {
        const [statsRes, alertsRes] = await Promise.all([
          fetch("/api/wattvision/stats"),
          fetch("/api/wattvision/alerts?limit=15"),
        ]);
        if (cancelled) return;
        if (statsRes.ok) setStats(await statsRes.json());
        if (alertsRes.ok) setAlerts(await alertsRes.json());
      } finally {
        if (!cancelled) {
          setStatsLoading(false);
          setAlertsLoading(false);
        }
      }
    }

    load();
    const interval = setInterval(load, 15_000);
    return () => { cancelled = true; clearInterval(interval); };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setReadingsLoading(true);
      try {
        const res = await fetch(`/api/wattvision/readings?period=${period}`);
        if (cancelled) return;
        if (res.ok) setReadings(await res.json());
      } finally {
        if (!cancelled) setReadingsLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [period]);

  function handleRefresh() {
    setStatsLoading(true);
    setReadingsLoading(true);
    setAlertsLoading(true);
    Promise.all([
      fetch("/api/wattvision/stats").then((r) => r.ok ? r.json() : null),
      fetch(`/api/wattvision/readings?period=${period}`).then((r) => r.ok ? r.json() : []),
      fetch("/api/wattvision/alerts?limit=15").then((r) => r.ok ? r.json() : []),
    ]).then(([s, rd, al]) => {
      if (s) setStats(s);
      setReadings(rd);
      setAlerts(al);
    }).finally(() => {
      setStatsLoading(false);
      setReadingsLoading(false);
      setAlertsLoading(false);
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="font-heading text-xl font-bold text-white">
            WattVision
          </h2>
          <LiveIndicator status={stats?.status ?? "live"} />
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          className="border-[#2C2C2E] bg-[#1E1E1E] text-[#98989D] hover:bg-[#252525] hover:text-white"
        >
          <RiRefreshLine className="mr-1 size-3" />
          Actualizar
        </Button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <KPIWatts watts={stats?.currentWatts ?? 0} loading={statsLoading} />
        <KPIKwh kwh={stats?.todayKwh ?? 0} loading={statsLoading} />
        <KPICost bs={stats?.todayCostBs ?? 0} loading={statsLoading} />
      </div>

      {/* Chart + Alerts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Chart - 8 columns */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-[#2C2C2E] bg-[#1E1E1E] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-medium text-[#98989D]">
                Consumo Eléctrico
              </h3>
              <div className="flex gap-1">
                {PERIOD_OPTIONS.map((opt) => (
                  <Button
                    key={opt.value}
                    variant={period === opt.value ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setPeriod(opt.value)}
                    className={
                      period === opt.value
                        ? "bg-[#00E5FF] text-[#121212] hover:bg-[#00E5FF]/80"
                        : "text-[#98989D] hover:bg-[#252525] hover:text-white"
                    }
                  >
                    {opt.label}
                  </Button>
                ))}
              </div>
            </div>
            {readingsLoading ? (
              <div className="flex h-[400px] items-center justify-center">
                <Spinner className="size-6 text-[#00E5FF]" />
              </div>
            ) : (
              <ConsumptionChart data={readings} />
            )}
          </div>
        </div>

        {/* Alerts - 4 columns */}
        <div className="lg:col-span-4">
          <AlertsPanel alerts={alerts} loading={alertsLoading} />
        </div>
      </div>
    </div>
  );
}
