"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const tickets = [
  { id: "TKT-001", subject: "Payment not reflecting", status: "Open", priority: "High", date: "12 Jan 2024" },
  { id: "TKT-002", subject: "Unable to add member", status: "In Progress", priority: "Medium", date: "11 Jan 2024" },
  { id: "TKT-003", subject: "Report generation error", status: "Resolved", priority: "Low", date: "10 Jan 2024" },
];

export default function SupportPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Support</h1>
        <p className="text-slate-500 mt-1">Get help from our support team</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* New Ticket Form */}
        <CardWrapper className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Submit a Ticket</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
              <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Brief description of your issue" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
              <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Describe your issue in detail..." />
            </div>
            <button type="submit" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              <Send size={16} /> Submit Ticket
            </button>
          </form>
        </CardWrapper>

        {/* Existing Tickets */}
        <CardWrapper className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Your Tickets</h3>
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-slate-500">{ticket.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    ticket.status === "Open" ? "bg-amber-100 text-amber-700" :
                    ticket.status === "In Progress" ? "bg-blue-100 text-blue-700" :
                    "bg-emerald-100 text-emerald-700"
                  }`}>{ticket.status}</span>
                </div>
                <p className="text-sm font-medium text-slate-900">{ticket.subject}</p>
                <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                  <span>{ticket.date}</span>
                  <span>•</span>
                  <span>{ticket.priority} priority</span>
                </div>
              </div>
            ))}
          </div>
        </CardWrapper>
      </div>
    </div>
  );
}
