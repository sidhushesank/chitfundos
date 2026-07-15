"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  ChevronDown,
} from "lucide-react";

import CardWrapper from "./CardWrapper";

type TotalEarningsCardProps = {
  data?: (number | string)[];
  periodLabel?: string;
};

type PeriodKey = "30d" | "45d" | "1m" | "1y";

const PERIOD_OPTIONS: Record<PeriodKey, { label: string; days: number }> = {
  "30d": { label: "Last 30 Days", days: 30 },
  "45d": { label: "Last 45 Days", days: 45 },
  "1m": { label: "Last 1 Month", days: 30 },
  "1y": { label: "Last 1 Year", days: 365 },
};

function buildSparklinePath(
  values: number[],
  width: number,
  height: number,
  padding = 2
) {
  if (!values.length) return "";
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min === 0 ? 1 : max - min;
  const stepX = (width - padding * 2) / (values.length - 1);
  const points = values.map((v, i) => {
    const x = padding + i * stepX;
    const y = height - padding - ((v - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });
  return `M${points.join(" L")}`;
}

export default function TotalEarningsCard({
  data = [],
  periodLabel = "Last 30 Days",
}: TotalEarningsCardProps) {
  const numericData: number[] = useMemo(() => {
    if (!Array.isArray(data)) return [];
    return data
      .map((v) => (typeof v === "number" ? v : Number(v)))
      .filter((v) => !Number.isNaN(v));
  }, [data]);

  const [period, setPeriod] = useState<PeriodKey>("30d");

  const slicedData: number[] = useMemo(() => {
    const wanted = PERIOD_OPTIONS[period].days;
    return numericData.slice(0, wanted);
  }, [numericData, period]);

  const { total, avg, min, max, pctChange, changePositive } = useMemo(() => {
    if (!slicedData.length) {
      return { total: 0, avg: 0, min: 0, max: 0, pctChange: 0, changePositive: null };
    }
    const total = slicedData.reduce((a, b) => a + b, 0);
    const avg = total / slicedData.length;
    const min = Math.min(...slicedData);
    const max = Math.max(...slicedData);
    const last = slicedData[slicedData.length - 1];
    const prev = slicedData[slicedData.length - 2] ?? last;
    const rawChange = prev !== 0 ? ((last - prev) / Math.abs(prev)) * 100 : 0;
    const pctChange = Math.round(rawChange);
    const changePositive = pctChange > 0 ? "up" : pctChange < 0 ? "down" : "flat";
    return { total, avg, min, max, pctChange, changePositive };
  }, [slicedData]);

  const sparkWidth = 140;
  const sparkHeight = 40;
  const sparkPath = buildSparklinePath(slicedData, sparkWidth, sparkHeight);

  return (
    <CardWrapper className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-600">Total Earnings</h3>
        <div className="relative">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as PeriodKey)}
            className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.entries(PERIOD_OPTIONS).map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <h2 className="text-3xl font-bold text-slate-900">
          ₹{total.toLocaleString()}
        </h2>
        {changePositive && (
          <span
            className={`flex items-center gap-0.5 text-sm font-medium ${
              changePositive === "up"
                ? "text-emerald-600"
                : changePositive === "down"
                ? "text-red-600"
                : "text-slate-500"
            }`}
          >
            {changePositive === "up" && <ArrowUpRight size={16} />}
            {changePositive === "down" && <ArrowDownRight size={16} />}
            {changePositive === "flat" && <Minus size={16} />}
            {pctChange}%
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-4">
        <p><span className="font-medium text-slate-700">Avg:</span> ₹{Math.round(avg).toLocaleString()}</p>
        <p><span className="font-medium text-slate-700">Min:</span> ₹{min.toLocaleString()}</p>
        <p><span className="font-medium text-slate-700">Max:</span> ₹{max.toLocaleString()}</p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-500">{periodLabel}</span>
        <svg width={sparkWidth} height={sparkHeight} className="overflow-visible">
          <path d={sparkPath} fill="none" stroke="#e2e8f0" strokeWidth={2} />
          <path d={sparkPath} fill="none" stroke="#3b82f6" strokeWidth={2} strokeLinecap="round" />
        </svg>
      </div>

      <p className={`mt-3 text-sm font-medium ${pctChange >= 0 ? "text-emerald-600" : "text-red-600"}`}>
        {pctChange >= 0 ? "+" : ""}
        {pctChange}% vs. previous period
      </p>
    </CardWrapper>
  );
}
