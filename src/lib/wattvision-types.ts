export type AlertType = "peak" | "vampire" | "normal";

export interface KPIStats {
  currentWatts: number;
  todayKwh: number;
  todayCostBs: number;
  status: "live" | "warning" | "danger";
}

export interface MeterReadingPoint {
  timestamp: string;
  watts: number;
  kwh: number;
  costBs: number;
}

export interface AlertItem {
  id: string;
  meterId: string;
  type: AlertType;
  message: string;
  watts: number;
  timestamp: string;
  acknowledged: boolean;
}

export type ChartPeriod = "24h" | "7d" | "30d";
