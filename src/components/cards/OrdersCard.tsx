"use client";

import { useState, useMemo } from "react";
import { TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import CardWrapper from "./CardWrapper";

type PeriodKey = "live" | "30d" | "7d";

type PeriodInfo = {
  label: string;
  orders: number;
  changePct: number;
};

const PERIODS: Record<PeriodKey, PeriodInfo> = {
  live: { label: "Live", orders: 42_500, changePct: 8 },
  "30d": { label: "30 Days", orders: 15_200, changePct: 5 },
  "7d": { label: "7 Days", orders: 4_800, changePct: -2 },
};

function formatOrders(value: number): string {
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)}k`;
  }
  return value.toString();
}

function generateChartData(seed: number) {
  return Array.from({ length: 7 }, (_, i) => ({
    name: `Day ${i + 1}`,
    value: Math.floor(Math.abs(Math.sin(seed + i * 12.9898 + 78.233) * 43758.5453 % 1) * 1000) + 200,
  }));
}

export default function OrdersCard() {
  const [period, setPeriod] = useState<PeriodKey>("live");

  const chartData = useMemo(() => {
    const seedMap: Record<PeriodKey, number> = { live: 7, "30d": 8, "7d": 9 };
    return generateChartData(seedMap[period]);
  }, [period]);

  const current = PERIODS[period];
  const changeIsPositive = current.changePct >= 0;

  return (
    <CardWrapper className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-50 rounded-lg">
            <TrendingUp size={18} className="text-emerald-600" />
          </div>
          <h3 className="text-sm font-medium text-slate-600">Total Orders</h3>
        </div>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as PeriodKey)}
          className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {Object.entries(PERIODS).map(([key, info]) => (
            <option key={key} value={key}>
              {info.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <h2 className="text-3xl font-bold text-slate-900">
          {formatOrders(current.orders)}
        </h2>
        <div className="flex items-center gap-1 mt-1">
          {changeIsPositive ? (
            <ArrowUpRight size={16} className="text-emerald-600" />
          ) : (
            <ArrowDownRight size={16} className="text-red-600" />
          )}
          <span
            className={`text-sm font-medium ${
              changeIsPositive ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {changeIsPositive ? "+" : ""}
            {current.changePct}%
          </span>
          <span className="text-sm text-slate-500 ml-1">vs last period</span>
        </div>
      </div>

      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#94a3b8" }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={((value: any) => [Number(value).toLocaleString(), "Orders"]) as any}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#10b981"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorOrders)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </CardWrapper>
  );
}
