"use client";

import {
  ResponsiveContainer,
  ComposedChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  CartesianGrid,
  Area,
} from "recharts";
import { useState, useMemo } from "react";

import CardWrapper from "./CardWrapper";

type Year = "2022" | "2023" | "2024";

const yearlyData: Record<Year, { name: string; value: number }[]> = {
  "2022": [
    { name: "Jan", value: 12 },
    { name: "Feb", value: 18 },
    { name: "Mar", value: 15 },
    { name: "Apr", value: 22 },
    { name: "May", value: 19 },
    { name: "Jun", value: 28 },
    { name: "Jul", value: 25 },
    { name: "Aug", value: 31 },
    { name: "Sep", value: 27 },
    { name: "Oct", value: 35 },
    { name: "Nov", value: 33 },
    { name: "Dec", value: 38 },
  ],
  "2023": [
    { name: "Jan", value: 20 },
    { name: "Feb", value: 35 },
    { name: "Mar", value: 28 },
    { name: "Apr", value: 45 },
    { name: "May", value: 38 },
    { name: "Jun", value: 55 },
    { name: "Jul", value: 48 },
    { name: "Aug", value: 52 },
    { name: "Sep", value: 46 },
    { name: "Oct", value: 60 },
    { name: "Nov", value: 58 },
    { name: "Dec", value: 65 },
  ],
  "2024": [
    { name: "Jan", value: 30 },
    { name: "Feb", value: 42 },
    { name: "Mar", value: 38 },
    { name: "Apr", value: 49 },
    { name: "May", value: 44 },
    { name: "Jun", value: 58 },
    { name: "Jul", value: 61 },
    { name: "Aug", value: 66 },
    { name: "Sep", value: 60 },
    { name: "Oct", value: 72 },
    { name: "Nov", value: 68 },
    { name: "Dec", value: 78 },
  ],
};

type Metric = "Revenue" | "Profit" | "Transactions";

const metricColors: Record<Metric, string> = {
  Revenue: "#3b82f6",
  Profit: "#10b981",
  Transactions: "#6366f1",
};

interface TooltipPayloadItem {
  value: number;
  stroke: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-lg p-3">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: payload[0].stroke }}
        />
        <p className="text-sm font-semibold text-slate-900">{payload[0].value}</p>
      </div>
    </div>
  );
};

export default function RevenueChartCard() {
  const [year, setYear] = useState<Year>("2024");
  const [metric, setMetric] = useState<Metric>("Revenue");

  const data = useMemo(() => yearlyData[year], [year]);
  const maxValue = useMemo(() => {
    const mx = Math.max(...data.map((d) => d.value));
    return Math.ceil(mx / 10) * 10;
  }, [data]);

  const barColor = metricColors[metric];

  return (
    <CardWrapper className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {metric} Overview
          </h3>
          <p className="text-sm text-slate-500">Monthly breakdown</p>
        </div>
        <div className="flex gap-2">
          <select
            value={year}
            onChange={(e) => setYear(e.target.value as Year)}
            className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.keys(yearlyData).map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <select
            value={metric}
            onChange={(e) => setMetric(e.target.value as Metric)}
            className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.keys(metricColors).map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              stroke="#e2e8f0"
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              stroke="#94a3b8"
              tick={{ fontSize: 12, fill: "#64748b" }}
            />
            <YAxis
              domain={[0, maxValue]}
              tickLine={false}
              axisLine={false}
              stroke="#94a3b8"
              tick={{ fontSize: 11, fill: "#64748b" }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(59, 130, 246, 0.05)" }} />
            <Area
              type="monotone"
              dataKey="value"
              stroke={barColor}
              fill={`${barColor}15`}
              strokeWidth={2}
              isAnimationActive={false}
            />
            <Bar
              dataKey="value"
              fill={barColor}
              radius={[4, 4, 0, 0]}
              barSize={24}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-sm text-slate-600">
          Total for {year}:{" "}
          <span className="font-semibold text-slate-900">
            {data.reduce((acc, cur) => acc + cur.value, 0)}
          </span>
        </span>
        <span className="text-xs text-slate-400">Updated just now</span>
      </div>
    </CardWrapper>
  );
}
