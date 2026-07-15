"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search, Users, Calendar, DollarSign, Eye, Edit, Trash2 } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const groups = [
  { id: "1", name: "Gold Members Group", members: 25, amount: "₹5,00,000", cycle: "Monthly", status: "Active", nextBid: "15 Jan 2024" },
  { id: "2", name: "Silver Savers", members: 20, amount: "₹2,00,000", cycle: "Monthly", status: "Active", nextBid: "18 Jan 2024" },
  { id: "3", name: "Platinum Circle", members: 30, amount: "₹10,00,000", cycle: "Quarterly", status: "Active", nextBid: "01 Feb 2024" },
  { id: "4", name: "Quick Return", members: 15, amount: "₹1,00,000", cycle: "Weekly", status: "Paused", nextBid: "-" },
  { id: "5", name: "Premium Fund", members: 40, amount: "₹20,00,000", cycle: "Monthly", status: "Active", nextBid: "20 Jan 2024" },
];

export default function GroupsPage() {
  const [search, setSearch] = useState("");

  const filtered = groups.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Chit Groups</h1>
          <p className="text-slate-500 mt-1">Manage all your chit fund groups</p>
        </div>
        <Link
          href="/groups/create"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={16} />
          Create Group
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Groups", value: "5", icon: Users, color: "bg-blue-50", iconColor: "text-blue-600" },
          { label: "Active Groups", value: "4", icon: Calendar, color: "bg-emerald-50", iconColor: "text-emerald-600" },
          { label: "Total Value", value: "₹38L", icon: DollarSign, color: "bg-violet-50", iconColor: "text-violet-600" },
          { label: "Pending Requests", value: "3", icon: Users, color: "bg-amber-50", iconColor: "text-amber-600" },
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

      {/* Search */}
      <CardWrapper className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search groups..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </CardWrapper>

      {/* Table */}
      <CardWrapper className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Group Name</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Members</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Amount</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Cycle</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Next Bid</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((group) => (
                <tr key={group.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users size={16} className="text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-slate-900">{group.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{group.members}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{group.amount}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{group.cycle}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{group.nextBid}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      group.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                    }`}>
                      {group.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardWrapper>
    </div>
  );
}
