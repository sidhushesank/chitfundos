"use client";

import { Gavel, Clock, Users, TrendingUp, ArrowUpRight } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const activeBids = [
  { id: "1", group: "Gold Members Group", currentBid: "₹4,20,000", bids: 12, timeLeft: "2h 15m", highestBidder: "Rajesh K." },
  { id: "2", group: "Silver Savers", currentBid: "₹1,85,000", bids: 8, timeLeft: "5h 30m", highestBidder: "Priya S." },
  { id: "3", group: "Premium Fund", currentBid: "₹18,50,000", bids: 22, timeLeft: "1d 4h", highestBidder: "Deepak V." },
];

const recentBids = [
  { id: "4", group: "Gold Members Group", winner: "Amit Singh", amount: "₹4,15,000", date: "10 Jan 2024" },
  { id: "5", group: "Silver Savers", winner: "Meena Kumari", amount: "₹1,80,000", date: "08 Jan 2024" },
  { id: "6", group: "Quick Return", winner: "Rajesh Verma", amount: "₹92,000", date: "05 Jan 2024" },
];

export default function BiddingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Bidding</h1>
        <p className="text-slate-500 mt-1">View and participate in live auctions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Active Auctions", value: "3", icon: Gavel, color: "bg-blue-50", iconColor: "text-blue-600" },
          { label: "Total Bids Today", value: "42", icon: TrendingUp, color: "bg-emerald-50", iconColor: "text-emerald-600" },
          { label: "Participants", value: "85", icon: Users, color: "bg-violet-50", iconColor: "text-violet-600" },
          { label: "Avg. Bid Amount", value: "₹3.2L", icon: ArrowUpRight, color: "bg-amber-50", iconColor: "text-amber-600" },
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

      {/* Active Auctions */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Live Auctions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeBids.map((bid) => (
            <CardWrapper key={bid.id} className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">Live</span>
                <div className="flex items-center gap-1 text-sm text-slate-500">
                  <Clock size={14} />
                  {bid.timeLeft}
                </div>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">{bid.group}</h3>
              <p className="text-2xl font-bold text-blue-600 mb-2">{bid.currentBid}</p>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{bid.bids} bids</span>
                <span>by {bid.highestBidder}</span>
              </div>
              <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Place Bid
              </button>
            </CardWrapper>
          ))}
        </div>
      </div>

      {/* Recent Completed */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Completed</h2>
        <CardWrapper className="overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Group</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Winner</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Amount</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentBids.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{b.group}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{b.winner}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{b.amount}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{b.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardWrapper>
      </div>
    </div>
  );
}
