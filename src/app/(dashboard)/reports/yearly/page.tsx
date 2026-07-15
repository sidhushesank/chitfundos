"use client";

import CardWrapper from "@/components/cards/CardWrapper";
import { TrendingUp, Users, DollarSign, BarChart3 } from "lucide-react";

export default function YearlyReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Yearly Reports</h1>
        <p className="text-slate-500 mt-1">Annual Performance Summary - 2023</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Annual Revenue", value: "₹52,80,000", icon: DollarSign },
          { label: "Total Members", value: "1,429", icon: Users },
          { label: "Groups Managed", value: "24", icon: BarChart3 },
          { label: "Avg Growth", value: "28%", icon: TrendingUp },
        ].map((stat) => (
          <CardWrapper key={stat.label} className="p-4">
            <p className="text-xs text-slate-500">{stat.label}</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </CardWrapper>
        ))}
      </div>

      <CardWrapper className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Quarterly Comparison</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { quarter: "Q1", revenue: "₹10,50,000", growth: "+10%" },
            { quarter: "Q2", revenue: "₹12,80,000", growth: "+22%" },
            { quarter: "Q3", revenue: "₹15,25,000", growth: "+19%" },
            { quarter: "Q4", revenue: "₹14,25,000", growth: "+18%" },
          ].map((q) => (
            <div key={q.quarter} className="p-4 bg-slate-50 rounded-lg text-center">
              <p className="text-sm font-medium text-slate-500">{q.quarter}</p>
              <p className="text-lg font-bold text-slate-900 mt-1">{q.revenue}</p>
              <p className="text-xs text-emerald-600">{q.growth}</p>
            </div>
          ))}
        </div>
      </CardWrapper>

      <CardWrapper className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Year Highlights</h3>
        <div className="grid grid-cols-2 gap-4">
          {["Revenue grew 52% year-over-year", "Expanded to 3 new cities", "Launched mobile app", "Zero fraud incidents", "99.8% payment collection rate", "Customer NPS score: 72"].map((h, i) => (
            <div key={i} className="flex items-start gap-2 p-3 bg-slate-50 rounded-lg">
              <span className="text-emerald-500">✓</span>
              <span className="text-sm text-slate-700">{h}</span>
            </div>
          ))}
        </div>
      </CardWrapper>
    </div>
  );
}
