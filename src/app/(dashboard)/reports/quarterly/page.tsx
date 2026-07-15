"use client";

import CardWrapper from "@/components/cards/CardWrapper";
import { TrendingUp, Users, DollarSign, BarChart3 } from "lucide-react";

export default function QuarterlyReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Quarterly Reports</h1>
        <p className="text-slate-500 mt-1">Q4 2023 (Oct - Dec) Performance Summary</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Q4 Revenue", value: "₹14,25,000", change: "+18%", icon: DollarSign },
          { label: "Total Members", value: "342", change: "+45", icon: Users },
          { label: "Groups Managed", value: "15", change: "+3", icon: BarChart3 },
          { label: "Growth", value: "22%", change: "+5%", icon: TrendingUp },
        ].map((stat) => (
          <CardWrapper key={stat.label} className="p-4">
            <p className="text-xs text-slate-500">{stat.label}</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{stat.value}</p>
            <p className="text-xs text-emerald-600 mt-1">{stat.change}</p>
          </CardWrapper>
        ))}
      </div>

      <CardWrapper className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Monthly Breakdown</h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            { month: "October", revenue: "₹4,20,000", members: "110", groups: "12" },
            { month: "November", revenue: "₹4,85,000", members: "118", groups: "13" },
            { month: "December", revenue: "₹5,20,000", members: "114", groups: "15" },
          ].map((m) => (
            <div key={m.month} className="p-4 bg-slate-50 rounded-lg">
              <h4 className="font-medium text-slate-900 mb-2">{m.month}</h4>
              <div className="space-y-1 text-sm text-slate-600">
                <p>Revenue: <span className="font-medium text-slate-900">{m.revenue}</span></p>
                <p>Members: <span className="font-medium text-slate-900">{m.members}</span></p>
                <p>Groups: <span className="font-medium text-slate-900">{m.groups}</span></p>
              </div>
            </div>
          ))}
        </div>
      </CardWrapper>
    </div>
  );
}
