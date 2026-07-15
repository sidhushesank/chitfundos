"use client";

import { useState } from "react";
import { Search, Plus, TrendingDown } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const expenses = [
  { id: "1", category: "Office Rent", description: "Monthly office space rent", amount: "₹25,000", date: "01 Jan 2024", status: "Paid" },
  { id: "2", category: "Salaries", description: "Staff salaries for January", amount: "₹1,50,000", date: "01 Jan 2024", status: "Paid" },
  { id: "3", category: "Utilities", description: "Electricity & Internet", amount: "₹8,500", date: "05 Jan 2024", status: "Paid" },
  { id: "4", category: "Marketing", description: "Digital ads campaign", amount: "₹15,000", date: "10 Jan 2024", status: "Pending" },
  { id: "5", category: "Travel", description: "Client meeting travel", amount: "₹5,200", date: "12 Jan 2024", status: "Pending" },
];

export default function ExpensesPage() {
  const [search, setSearch] = useState("");
  const filtered = expenses.filter((e) => e.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Expenses</h1>
          <p className="text-slate-500 mt-1">Track and manage all business expenses</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus size={16} /> Add Expense
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <CardWrapper className="p-4">
          <p className="text-xs text-slate-500">Total Expenses</p>
          <p className="text-xl font-bold text-slate-900 mt-1">₹2,03,700</p>
        </CardWrapper>
        <CardWrapper className="p-4">
          <p className="text-xs text-slate-500">This Month</p>
          <p className="text-xl font-bold text-slate-900 mt-1">₹2,03,700</p>
        </CardWrapper>
        <CardWrapper className="p-4">
          <p className="text-xs text-slate-500">Pending</p>
          <p className="text-xl font-bold text-amber-600 mt-1">₹20,200</p>
        </CardWrapper>
      </div>

      <CardWrapper className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search expenses..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
      </CardWrapper>

      <CardWrapper className="overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Category</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Description</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Amount</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Date</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((exp) => (
              <tr key={exp.id} className="hover:bg-slate-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-red-50 rounded-lg"><TrendingDown size={14} className="text-red-600" /></div>
                    <span className="text-sm font-medium text-slate-900">{exp.category}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{exp.description}</td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{exp.amount}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{exp.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    exp.status === "Paid" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                  }`}>{exp.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardWrapper>
    </div>
  );
}
