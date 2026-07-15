"use client";

import CardWrapper from "@/components/cards/CardWrapper";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">System Settings</h1>
        <p className="text-slate-500 mt-1">Configure platform-wide settings</p>
      </div>

      <CardWrapper className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">General Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Platform Name</label>
            <input type="text" defaultValue="ChitFundOS" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
            <input type="email" defaultValue="support@chitfundos.com" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Default Currency</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>INR (₹)</option>
              <option>USD ($)</option>
            </select>
          </div>
        </div>
      </CardWrapper>

      <CardWrapper className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Notification Settings</h3>
        <div className="space-y-3">
          {["Email notifications", "SMS notifications", "Push notifications", "Weekly digest"].map((item) => (
            <label key={item} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer">
              <span className="text-sm text-slate-700">{item}</span>
              <input type="checkbox" defaultChecked className="h-4 w-4 text-blue-600 rounded border-slate-300" />
            </label>
          ))}
        </div>
      </CardWrapper>

      <div className="flex gap-3">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
          Save Changes
        </button>
        <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
          Reset
        </button>
      </div>
    </div>
  );
}
