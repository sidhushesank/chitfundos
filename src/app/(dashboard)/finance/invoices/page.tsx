"use client";

import { useState } from "react";
import { Search, Plus, Download, Eye, Send } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const invoices = [
  { id: "INV-001", client: "Rajesh Kumar", amount: "₹50,000", date: "12 Jan 2024", due: "26 Jan 2024", status: "Paid" },
  { id: "INV-002", client: "Priya Sharma", amount: "₹25,000", date: "10 Jan 2024", due: "24 Jan 2024", status: "Pending" },
  { id: "INV-003", client: "Amit Singh", amount: "₹75,000", date: "08 Jan 2024", due: "22 Jan 2024", status: "Overdue" },
  { id: "INV-004", client: "Deepak Verma", amount: "₹30,000", date: "05 Jan 2024", due: "19 Jan 2024", status: "Paid" },
  { id: "INV-005", client: "Sneha Gupta", amount: "₹45,000", date: "03 Jan 2024", due: "17 Jan 2024", status: "Pending" },
];

export default function InvoicesPage() {
  const [search, setSearch] = useState("");
  const filtered = invoices.filter((i) => i.client.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Invoices</h1>
          <p className="text-slate-500 mt-1">Manage and track all invoices</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus size={16} /> New Invoice
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Invoiced", value: "₹2,25,000", color: "bg-blue-50", iconColor: "text-blue-600" },
          { label: "Paid", value: "₹80,000", color: "bg-emerald-50", iconColor: "text-emerald-600" },
          { label: "Pending", value: "₹70,000", color: "bg-amber-50", iconColor: "text-amber-600" },
          { label: "Overdue", value: "₹75,000", color: "bg-red-50", iconColor: "text-red-600" },
        ].map((stat) => (
          <CardWrapper key={stat.label} className="p-4">
            <p className="text-xs text-slate-500">{stat.label}</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </CardWrapper>
        ))}
      </div>

      <CardWrapper className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search invoices..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100">
            <Download size={16} /> Export
          </button>
        </div>
      </CardWrapper>

      <CardWrapper className="overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Invoice ID</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Client</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Amount</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Date</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Due Date</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Status</th>
              <th className="text-right px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{inv.id}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{inv.client}</td>
                <td className="px-6 py-4 text-sm text-slate-900 font-medium">{inv.amount}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{inv.date}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{inv.due}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    inv.status === "Paid" ? "bg-emerald-100 text-emerald-700" :
                    inv.status === "Pending" ? "bg-amber-100 text-amber-700" :
                    "bg-red-100 text-red-700"
                  }`}>{inv.status}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Eye size={16} /></button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg"><Send size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardWrapper>
    </div>
  );
}
