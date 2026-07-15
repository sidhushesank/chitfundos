"use client";

import { useState, useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { TrendingUp, ArrowUpRight, DollarSign, Shield } from "lucide-react";

import CardWrapper from "./CardWrapper";

type MetricKey = "growth" | "revenue" | "profit" | "risk";

type MetricInfo = {
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  value: number;
  color?: string;
};

const METRICS: Record<MetricKey, MetricInfo> = {
  growth: {
    label: "Company Growth",
    icon: TrendingUp,
    value: 78,
    color: "#3b82f6",
  },
  revenue: {
    label: "Monthly Revenue",
    icon: DollarSign,
    value: 54,
    color: "#10b981",
  },
  profit: {
    label: "Net Profit",
    icon: ArrowUpRight,
    value: 42,
    color: "#6366f1",
  },
  risk: {
    label: "Risk Index",
    icon: Shield,
    value: 23,
    color: "#f59e0b",
  },
};

export default function RadialStatsCard() {
  const [metric, setMetric] = useState<MetricKey>("growth");

  const chartData = useMemo(() => {
    const v = METRICS[metric].value;
    return [
      { name: METRICS[metric].label, value: v },
      { name: "remaining", value: 100 - v },
    ];
  }, [metric]);

  const current = METRICS[metric];
  const barColor = current.color ?? "#3b82f6";

  return (
    <CardWrapper className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-blue-50 rounded-lg">
          <current.icon size={18} className="text-blue-600" />
        </div>
        <h3 className="text-sm font-medium text-slate-600">{current.label}</h3>
      </div>

      <div className="relative h-40 mb-4">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              innerRadius="70%"
              outerRadius="100%"
              stroke="none"
              isAnimationActive
              animationDuration={1200}
            >
              {chartData.map((_, i) => (
                <Cell
                  key={`cell-${i}`}
                  fill={i === 0 ? barColor : "#e2e8f0"}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
              }}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={((value: any) => `${value}%`) as any}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold text-slate-900">{current.value}%</span>
        </div>
      </div>

      <div className="flex justify-center">
        <select
          value={metric}
          onChange={(e) => setMetric(e.target.value as MetricKey)}
          className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {Object.entries(METRICS).map(([key, info]) => (
            <option key={key} value={key}>
              {info.label}
            </option>
          ))}
        </select>
      </div>
    </CardWrapper>
  );
}
