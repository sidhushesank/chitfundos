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

type PeriodKey = "30d" | "7d" | "all";

type PeriodInfo = {
  label: string;
  revenue: number;
  changePct: number;
};

const PERIODS: Record<PeriodKey, PeriodInfo> = {
  "30d": { label: "30 Days", revenue: 12_400, changePct: 2.5 },
  "7d": { label: "7 Days", revenue: 3_720, changePct: 1.1 },
  all: { label: "All Time", revenue: 284_560, changePct: 12.7 },
};

function formatCurrency(value: number): string {
  return `$${value.toLocaleString("en-US")}`;
}

function generateChartData(seed: number) {
  return Array.from({ length: 7 }, (_, i) => ({
    name: `Day ${i + 1}`,
    value: Math.floor(Math.abs(Math.sin(seed + i * 12.9898 + 78.233) * 43758.5453 % 1) * 5000) + 1000,
  }));
}

export default function TotalRevenueCard() {
  const [period, setPeriod] = useState<PeriodKey>("30d");

  const chartData = useMemo(() => {
    const seedMap: Record<PeriodKey, number> = { "30d": 1, "7d": 2, all: 3 };
    return generateChartData(seedMap[period]);
  }, [period]);

  const current = PERIODS[period];
  const changeIsPositive = current.changePct >= 0;

  return (
    <CardWrapper className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-50 rounded-lg">
            <TrendingUp size={18} className="text-blue-600" />
          </div>
          <h3 className="text-sm font-medium text-slate-600">Total Revenue</h3>
        </div>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as PeriodKey)}
          className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          {Object.entries(PERIODS).map(([k, info]) => (
            <option key={k} value={k}>
              {info.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <h2 className="text-3xl font-bold text-slate-900">
          {formatCurrency(current.revenue)}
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
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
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
              formatter={((value: any) => [`$${Number(value).toLocaleString()}`, "Revenue"]) as any}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </CardWrapper>
  );
}
