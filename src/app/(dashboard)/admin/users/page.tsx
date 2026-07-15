"use client";

import { useState } from "react";
import { Search, Plus, Eye, Edit, Trash2 } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const users = [
  { id: "1", name: "Rajesh Kumar", email: "rajesh@example.com", role: "Organizer", status: "Active", groups: 5 },
  { id: "2", name: "Priya Sharma", email: "priya@example.com", role: "Organizer", status: "Active", groups: 3 },
  { id: "3", name: "Amit Singh", email: "amit@example.com", role: "Member", status: "Active", groups: 2 },
  { id: "4", name: "Deepak Verma", email: "deepak@example.com", role: "Organizer", status: "Active", groups: 8 },
  { id: "5", name: "Sneha Gupta", email: "sneha@example.com", role: "Member", status: "Inactive", groups: 1 },
];

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const filtered = users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500 mt-1">Manage all platform users</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus size={16} /> Add User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <CardWrapper className="p-4">
          <p className="text-xs text-slate-500">Total Users</p>
          <p className="text-xl font-bold text-slate-900 mt-1">5</p>
        </CardWrapper>
        <CardWrapper className="p-4">
          <p className="text-xs text-slate-500">Organizers</p>
          <p className="text-xl font-bold text-slate-900 mt-1">3</p>
        </CardWrapper>
        <CardWrapper className="p-4">
          <p className="text-xs text-slate-500">Members</p>
          <p className="text-xl font-bold text-slate-900 mt-1">2</p>
        </CardWrapper>
      </div>

      <CardWrapper className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
      </CardWrapper>

      <CardWrapper className="overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">User</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Role</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Groups</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Status</th>
              <th className="text-right px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-slate-600">{u.name.split(" ").map(n => n[0]).join("")}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    u.role === "Organizer" ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-600"
                  }`}>{u.role}</span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{u.groups}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    u.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                  }`}>{u.status}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Eye size={16} /></button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg"><Edit size={16} /></button>
                    <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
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
