"use client";

import CardWrapper from "@/components/cards/CardWrapper";
import { Calendar, TrendingUp, Users, DollarSign } from "lucide-react";

export default function MonthlyReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Monthly Reports</h1>
        <p className="text-slate-500 mt-1">Performance overview for January 2024</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Revenue", value: "₹4,85,000", change: "+12%", icon: DollarSign, color: "bg-blue-50", iconColor: "text-blue-600" },
          { label: "New Members", value: "28", change: "+8%", icon: Users, color: "bg-emerald-50", iconColor: "text-emerald-600" },
          { label: "Active Groups", value: "12", change: "+2", icon: Calendar, color: "bg-violet-50", iconColor: "text-violet-600" },
          { label: "Growth Rate", value: "15%", change: "+3%", icon: TrendingUp, color: "bg-amber-50", iconColor: "text-amber-600" },
        ].map((stat) => (
          <CardWrapper key={stat.label} className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.color}`}><stat.icon size={18} className={stat.iconColor} /></div>
              <div>
                <p className="text-xs text-slate-500">{stat.label}</p>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-emerald-600">{stat.change} vs last month</p>
              </div>
            </div>
          </CardWrapper>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CardWrapper className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Top Performing Groups</h3>
          <div className="space-y-3">
            {["Gold Members Group", "Premium Fund", "Platinum Circle"].map((g, i) => (
              <div key={g} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium text-blue-600">{i + 1}</span>
                  <span className="text-sm font-medium text-slate-900">{g}</span>
                </div>
                <span className="text-sm font-medium text-emerald-600">₹{[1.5, 1.2, 0.9][i]}L</span>
              </div>
            ))}
          </div>
        </CardWrapper>
        <CardWrapper className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Key Highlights</h3>
          <div className="space-y-3">
            {["All groups maintained 100% collection rate", "3 new groups launched this month", "Zero defaulters recorded", "Customer satisfaction: 4.8/5"].map((h, i) => (
              <div key={i} className="flex items-start gap-2 p-3 bg-slate-50 rounded-lg">
                <span className="text-emerald-500 mt-0.5">✓</span>
                <span className="text-sm text-slate-700">{h}</span>
              </div>
            ))}
          </div>
        </CardWrapper>
      </div>
    </div>
  );
}
