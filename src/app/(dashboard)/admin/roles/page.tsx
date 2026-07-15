"use client";

import { Shield, Edit } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const roles = [
  { id: "1", name: "Super Admin", description: "Full platform access", users: 1, permissions: ["All"], color: "bg-red-50", iconColor: "text-red-600" },
  { id: "2", name: "Organizer", description: "Manage groups and members", users: 3, permissions: ["Groups", "Members", "Finance", "Reports"], color: "bg-blue-50", iconColor: "text-blue-600" },
  { id: "3", name: "Member", description: "View groups and make payments", users: 2, permissions: ["View Groups", "Payments", "Profile"], color: "bg-emerald-50", iconColor: "text-emerald-600" },
];

export default function RolesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Roles & Permissions</h1>
        <p className="text-slate-500 mt-1">Manage user roles and access control</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map((role) => (
          <CardWrapper key={role.id} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${role.color}`}>
                <Shield size={20} className={role.iconColor} />
              </div>
              <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <Edit size={16} />
              </button>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">{role.name}</h3>
            <p className="text-sm text-slate-500 mt-1">{role.description}</p>
            <p className="text-sm text-slate-600 mt-3">
              <span className="font-medium">{role.users}</span> users with this role
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-xs font-medium text-slate-500 mb-2">Permissions</p>
              <div className="flex flex-wrap gap-1">
                {role.permissions.map((p) => (
                  <span key={p} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs">{p}</span>
                ))}
              </div>
            </div>
          </CardWrapper>
        ))}
      </div>
    </div>
  );
}
