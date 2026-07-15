"use client";

import { useState } from "react";
import { Search, Plus, ArrowUpRight, ArrowDownRight } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const payments = [
  { id: "1", type: "Credit", from: "Rajesh Kumar", to: "Group Fund", amount: "₹5,000", date: "12 Jan 2024", method: "UPI" },
  { id: "2", type: "Debit", from: "Group Fund", to: "Priya Sharma", amount: "₹45,000", date: "11 Jan 2024", method: "Bank Transfer" },
  { id: "3", type: "Credit", from: "Amit Singh", to: "Group Fund", amount: "₹5,000", date: "10 Jan 2024", method: "Cash" },
  { id: "4", type: "Credit", from: "Deepak Verma", to: "Group Fund", amount: "₹5,000", date: "10 Jan 2024", method: "UPI" },
  { id: "5", type: "Debit", from: "Group Fund", to: "Sneha Gupta", amount: "₹35,000", date: "09 Jan 2024", method: "Bank Transfer" },
];

export default function PaymentsPage() {
  const [search, setSearch] = useState("");
  const filtered = payments.filter((p) => p.from.toLowerCase().includes(search.toLowerCase()) || p.to.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Payments</h1>
          <p className="text-slate-500 mt-1">Track all incoming and outgoing payments</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus size={16} /> Record Payment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <CardWrapper className="p-4">
          <p className="text-xs text-slate-500">Total Incoming</p>
          <p className="text-xl font-bold text-emerald-600 mt-1">₹15,000</p>
        </CardWrapper>
        <CardWrapper className="p-4">
          <p className="text-xs text-slate-500">Total Outgoing</p>
          <p className="text-xl font-bold text-red-600 mt-1">₹80,000</p>
        </CardWrapper>
        <CardWrapper className="p-4">
          <p className="text-xs text-slate-500">Net Balance</p>
          <p className="text-xl font-bold text-slate-900 mt-1">-₹65,000</p>
        </CardWrapper>
      </div>

      <CardWrapper className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search payments..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
      </CardWrapper>

      <CardWrapper className="overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Type</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">From</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">To</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Amount</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Method</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <td className="px-6 py-4">
                  <div className={`p-1.5 rounded-lg inline-flex ${p.type === "Credit" ? "bg-emerald-50" : "bg-red-50"}`}>
                    {p.type === "Credit" ? <ArrowDownRight size={14} className="text-emerald-600" /> : <ArrowUpRight size={14} className="text-red-600" />}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{p.from}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{p.to}</td>
                <td className={`px-6 py-4 text-sm font-medium ${p.type === "Credit" ? "text-emerald-600" : "text-red-600"}`}>{p.amount}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{p.method}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{p.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardWrapper>
    </div>
  );
}
