"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import {
  RiMoneyDollarCircleLine,
  RiShoppingCartLine,
  RiUserLine,
  RiRefreshLine,
  RiErrorWarningLine,
} from "@remixicon/react";

const RevenueChart = dynamic(() => import("./revenue-chart"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[350px] items-center justify-center">
      <Spinner className="size-6" />
    </div>
  ),
});

type Period = "7d" | "30d" | "90d";

interface Stats {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  revenueChange: number;
  ordersChange: number;
  usersChange: number;
}

interface RevenuePoint {
  date: string;
  revenue: number;
}

interface Order {
  id: string;
  customerName: string;
  total: number;
  status: string;
  createdAt: string;
}

interface DashboardState {
  stats: Stats | null;
  revenue: RevenuePoint[];
  orders: Order[];
  statsLoading: boolean;
  revenueLoading: boolean;
  ordersLoading: boolean;
  statsError: string | null;
  revenueError: string | null;
  ordersError: string | null;
}

const PERIOD_OPTIONS: { value: Period; label: string }[] = [
  { value: "7d", label: "7 วัน" },
  { value: "30d", label: "30 วัน" },
  { value: "90d", label: "90 วัน" },
];

function formatTHB(value: number): string {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
  }).format(value);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status: string }) {
  const variant =
    status === "completed"
      ? "default"
      : status === "pending"
        ? "secondary"
        : "destructive";
  return <Badge variant={variant}>{status}</Badge>;
}

function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-2 py-8 text-center">
      <RiErrorWarningLine className="size-8 text-destructive" />
      <p className="text-sm text-muted-foreground">{message}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        <RiRefreshLine className="mr-1 size-3" />
        ลองใหม่
      </Button>
    </div>
  );
}

function KPICards({
  stats,
  loading,
  error,
  onRetry,
}: {
  stats: Stats | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardContent className="flex items-center justify-center py-8">
              <Spinner className="size-5" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent>
          <ErrorState message={error} onRetry={onRetry} />
        </CardContent>
      </Card>
    );
  }

  if (!stats) return null;

  const items = [
    {
      title: "รายได้รวม",
      value: formatTHB(stats.totalRevenue),
      change: stats.revenueChange,
      icon: RiMoneyDollarCircleLine,
    },
    {
      title: "คำสั่งซื้อ",
      value: stats.totalOrders.toLocaleString("th-TH"),
      change: stats.ordersChange,
      icon: RiShoppingCartLine,
    },
    {
      title: "ผู้ใช้ทั้งหมด",
      value: stats.totalUsers.toLocaleString("th-TH"),
      change: stats.usersChange,
      icon: RiUserLine,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Card key={item.title}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-muted-foreground">
                {item.title}
              </CardTitle>
              <item.icon className="size-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{item.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {item.change >= 0 ? "+" : ""}
              {item.change.toFixed(1)}% จากเดือนที่แล้ว
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function RevenueSection({
  data,
  period,
  loading,
  error,
  onPeriodChange,
  onRetry,
}: {
  data: RevenuePoint[];
  period: Period;
  loading: boolean;
  error: string | null;
  onPeriodChange: (p: Period) => void;
  onRetry: () => void;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>รายได้</CardTitle>
          <div className="flex gap-1">
            {PERIOD_OPTIONS.map((opt) => (
              <Button
                key={opt.value}
                variant={period === opt.value ? "default" : "outline"}
                size="sm"
                onClick={() => onPeriodChange(opt.value)}
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex h-[350px] items-center justify-center">
            <Spinner className="size-6" />
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={onRetry} />
        ) : (
          <RevenueChart data={data} />
        )}
      </CardContent>
    </Card>
  );
}

function RecentOrders({
  orders,
  loading,
  error,
  onRetry,
}: {
  orders: Order[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>คำสั่งซื้อล่าสุด</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Spinner className="size-5" />
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={onRetry} />
        ) : orders.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            ไม่มีคำสั่งซื้อ
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>รหัส</TableHead>
                <TableHead>ลูกค้า</TableHead>
                <TableHead>ยอดรวม</TableHead>
                <TableHead>สถานะ</TableHead>
                <TableHead>วันที่</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-xs">
                    {order.id.slice(0, 8)}...
                  </TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>{formatTHB(order.total)}</TableCell>
                  <TableCell>
                    <StatusBadge status={order.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDate(order.createdAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

export default function DashboardClient() {
  const [period, setPeriod] = useState<Period>("30d");
  const [state, setState] = useState<DashboardState>({
    stats: null,
    revenue: [],
    orders: [],
    statsLoading: true,
    revenueLoading: true,
    ordersLoading: true,
    statsError: null,
    revenueError: null,
    ordersError: null,
  });

  const fetchStats = useCallback(async () => {
    setState((s) => ({ ...s, statsLoading: true, statsError: null }));
    try {
      const res = await fetch("/api/admin/stats");
      if (!res.ok) throw new Error("ไม่สามารถโหลดข้อมูลสถิติได้");
      const data = await res.json();
      setState((s) => ({ ...s, stats: data, statsLoading: false }));
    } catch (err) {
      setState((s) => ({
        ...s,
        statsLoading: false,
        statsError: err instanceof Error ? err.message : "เกิดข้อผิดพลาด",
      }));
    }
  }, []);

  const fetchRevenue = useCallback(async (p: Period) => {
    setState((s) => ({ ...s, revenueLoading: true, revenueError: null }));
    try {
      const res = await fetch(`/api/admin/revenue?period=${p}`);
      if (!res.ok) throw new Error("ไม่สามารถโหลดข้อมูลรายได้ได้");
      const data = await res.json();
      setState((s) => ({ ...s, revenue: data, revenueLoading: false }));
    } catch (err) {
      setState((s) => ({
        ...s,
        revenueLoading: false,
        revenueError: err instanceof Error ? err.message : "เกิดข้อผิดพลาด",
      }));
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    setState((s) => ({ ...s, ordersLoading: true, ordersError: null }));
    try {
      const res = await fetch("/api/admin/orders?limit=5");
      if (!res.ok) throw new Error("ไม่สามารถโหลดคำสั่งซื้อได้");
      const data = await res.json();
      setState((s) => ({ ...s, orders: data, ordersLoading: false }));
    } catch (err) {
      setState((s) => ({
        ...s,
        ordersLoading: false,
        ordersError: err instanceof Error ? err.message : "เกิดข้อผิดพลาด",
      }));
    }
  }, []);

  useEffect(() => {
    fetchStats();
    fetchOrders();
  }, [fetchStats, fetchOrders]);

  useEffect(() => {
    fetchRevenue(period);
  }, [period, fetchRevenue]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchStats();
      fetchOrders();
    }, 30_000);
    return () => clearInterval(interval);
  }, [fetchStats, fetchOrders]);

  const handlePeriodChange = useCallback(
    (newPeriod: Period) => {
      setPeriod(newPeriod);
    },
    []
  );

  return (
    <div className="space-y-6">
      <KPICards
        stats={state.stats}
        loading={state.statsLoading}
        error={state.statsError}
        onRetry={fetchStats}
      />
      <RevenueSection
        data={state.revenue}
        period={period}
        loading={state.revenueLoading}
        error={state.revenueError}
        onPeriodChange={handlePeriodChange}
        onRetry={() => fetchRevenue(period)}
      />
      <RecentOrders
        orders={state.orders}
        loading={state.ordersLoading}
        error={state.ordersError}
        onRetry={fetchOrders}
      />
    </div>
  );
}
