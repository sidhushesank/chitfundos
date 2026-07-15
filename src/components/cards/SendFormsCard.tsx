"use client";

import { useState, useMemo } from "react";
import { Mail, ArrowUpRight, ArrowDownRight } from "lucide-react";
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
  totalForms: number;
  changePct: number;
};

const PERIODS: Record<PeriodKey, PeriodInfo> = {
  "30d": { label: "30 Days", totalForms: 2_200, changePct: 3.2 },
  "7d": { label: "7 Days", totalForms: 540, changePct: 1.1 },
  all: { label: "All Time", totalForms: 75_340, changePct: 12.7 },
};

function formatNumber(value: number): string {
  return value.toLocaleString();
}

function generateChartData(seed: number) {
  return Array.from({ length: 7 }, (_, i) => ({
    name: `Day ${i + 1}`,
    value: Math.floor(Math.abs(Math.sin(seed + i * 12.9898 + 78.233) * 43758.5453 % 1) * 300) + 50,
  }));
}

export default function SendFormsCard() {
  const [period, setPeriod] = useState<PeriodKey>("30d");

  const chartData = useMemo(() => {
    const seedMap: Record<PeriodKey, number> = { "30d": 4, "7d": 5, all: 6 };
    return generateChartData(seedMap[period]);
  }, [period]);

  const current = PERIODS[period];
  const changeIsPositive = current.changePct >= 0;

  return (
    <CardWrapper className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-50 rounded-lg">
            <Mail size={18} className="text-indigo-600" />
          </div>
          <h3 className="text-sm font-medium text-slate-600">Send Forms</h3>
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
          {formatNumber(current.totalForms)}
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
              <linearGradient id="colorForms" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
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
              formatter={((value: any) => [Number(value).toLocaleString(), "Forms"]) as any}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#6366f1"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorForms)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </CardWrapper>
  );
}
