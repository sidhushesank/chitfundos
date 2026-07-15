"use client";

import { CreditCard, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

import CardWrapper from "./CardWrapper";

type TrendPoint = { x: number; y: number };

type CardItem = {
  name: string;
  amt: string;
  trend: TrendPoint[];
  direction: "up" | "down";
};

const data: CardItem[] = [
  {
    name: "Credit card",
    amt: "₹5,888",
    trend: [{ x: 1, y: 5800 }, { x: 2, y: 5900 }, { x: 3, y: 5888 }],
    direction: "up",
  },
  {
    name: "Debit card",
    amt: "₹5,622",
    trend: [{ x: 1, y: 5500 }, { x: 2, y: 5600 }, { x: 3, y: 5622 }],
    direction: "down",
  },
  {
    name: "ATM card",
    amt: "₹2,538",
    trend: [{ x: 1, y: 2400 }, { x: 2, y: 2500 }, { x: 3, y: 2538 }],
    direction: "up",
  },
  {
    name: "Prepaid card",
    amt: "₹5,862",
    trend: [{ x: 1, y: 5700 }, { x: 2, y: 5800 }, { x: 3, y: 5862 }],
    direction: "down",
  },
];

const SparkLine = ({ data }: { data: TrendPoint[] }) => (
  <ResponsiveContainer width={60} height={24}>
    <LineChart data={data}>
      <Line
        type="monotone"
        dataKey="y"
        stroke="#3b82f6"
        strokeWidth={2}
        dot={false}
      />
    </LineChart>
  </ResponsiveContainer>
);

export default function PaymentHistoryCard() {
  return (
    <CardWrapper className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Payment History</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {data.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg">
                <CreditCard size={18} className="text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-500">Today</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <SparkLine data={item.trend} />
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-slate-900">{item.amt}</span>
                {item.direction === "up" ? (
                  <ArrowUpRight size={14} className="text-emerald-600" />
                ) : (
                  <ArrowDownRight size={14} className="text-red-600" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </CardWrapper>
  );
}
