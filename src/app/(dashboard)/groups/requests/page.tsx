"use client";

import { useState } from "react";
import { Check, X, Clock, Users } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const requests = [
  { id: "1", name: "Anita Sharma", phone: "9876543210", group: "Gold Members Group", date: "12 Jan 2024", status: "Pending" },
  { id: "2", name: "Vikram Patel", phone: "9123456789", group: "Silver Savers", date: "11 Jan 2024", status: "Pending" },
  { id: "3", name: "Meena Kumari", phone: "9988776655", group: "Platinum Circle", date: "10 Jan 2024", status: "Pending" },
  { id: "4", name: "Rajesh Verma", phone: "8877665544", group: "Gold Members Group", date: "09 Jan 2024", status: "Approved" },
  { id: "5", name: "Sunita Devi", phone: "7766554433", group: "Premium Fund", date: "08 Jan 2024", status: "Rejected" },
];

export default function JoinRequestsPage() {
  const [filter, setFilter] = useState<"all" | "Pending" | "Approved" | "Rejected">("all");

  const filtered = filter === "all" ? requests : requests.filter((r) => r.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Join Requests</h1>
        <p className="text-slate-500 mt-1">Review and manage member join requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Pending", value: requests.filter((r) => r.status === "Pending").length, icon: Clock, color: "bg-amber-50", iconColor: "text-amber-600" },
          { label: "Approved", value: requests.filter((r) => r.status === "Approved").length, icon: Check, color: "bg-emerald-50", iconColor: "text-emerald-600" },
          { label: "Rejected", value: requests.filter((r) => r.status === "Rejected").length, icon: X, color: "bg-red-50", iconColor: "text-red-600" },
        ].map((stat) => (
          <CardWrapper key={stat.label} className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon size={18} className={stat.iconColor} />
              </div>
              <div>
                <p className="text-xs text-slate-500">{stat.label}</p>
                <p className="text-lg font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          </CardWrapper>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {(["all", "Pending", "Approved", "Rejected"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === f ? "bg-blue-600 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {f === "all" ? "All" : f}
          </button>
        ))}
      </div>

      {/* Requests List */}
      <div className="space-y-3">
        {filtered.map((req) => (
          <CardWrapper key={req.id} className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                  <Users size={18} className="text-slate-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">{req.name}</p>
                  <p className="text-xs text-slate-500">{req.phone} • {req.group}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">{req.date}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  req.status === "Pending" ? "bg-amber-100 text-amber-700" :
                  req.status === "Approved" ? "bg-emerald-100 text-emerald-700" :
                  "bg-red-100 text-red-700"
                }`}>
                  {req.status}
                </span>
                {req.status === "Pending" && (
                  <div className="flex gap-1">
                    <button className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                      <Check size={16} />
                    </button>
                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </CardWrapper>
        ))}
      </div>
    </div>
  );
}
