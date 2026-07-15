"use client";

import { FileText, Search, ChevronRight, BookOpen, Video, HelpCircle } from "lucide-react";
import CardWrapper from "@/components/cards/CardWrapper";

const docs = [
  { id: "1", title: "Getting Started Guide", description: "Learn the basics of ChitFundOS", category: "Beginner", readTime: "5 min" },
  { id: "2", title: "Creating Your First Group", description: "Step-by-step guide to setting up a chit group", category: "Guide", readTime: "10 min" },
  { id: "3", title: "Managing Members", description: "How to add, remove, and manage group members", category: "Guide", readTime: "8 min" },
  { id: "4", title: "Understanding Bidding", description: "Complete guide to the bidding process", category: "Advanced", readTime: "12 min" },
  { id: "5", title: "Financial Reports", description: "How to generate and interpret reports", category: "Guide", readTime: "7 min" },
  { id: "6", title: "Payment Processing", description: "Setting up payment collection and disbursement", category: "Advanced", readTime: "15 min" },
];

export default function DocsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Documentation</h1>
        <p className="text-slate-500 mt-1">Learn how to use ChitFundOS effectively</p>
      </div>

      <CardWrapper className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search documentation..." className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
      </CardWrapper>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: BookOpen, label: "Guides", count: "12 articles", color: "bg-blue-50", iconColor: "text-blue-600" },
          { icon: Video, label: "Video Tutorials", count: "8 videos", color: "bg-emerald-50", iconColor: "text-emerald-600" },
          { icon: HelpCircle, label: "FAQ", count: "24 questions", color: "bg-violet-50", iconColor: "text-violet-600" },
        ].map((cat) => (
          <CardWrapper key={cat.label} className="p-4 cursor-pointer hover:border-blue-200">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${cat.color}`}><cat.icon size={18} className={cat.iconColor} /></div>
              <div>
                <p className="text-sm font-medium text-slate-900">{cat.label}</p>
                <p className="text-xs text-slate-500">{cat.count}</p>
              </div>
            </div>
          </CardWrapper>
        ))}
      </div>

      <div className="space-y-3">
        {docs.map((doc) => (
          <CardWrapper key={doc.id} className="p-4 cursor-pointer hover:border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 rounded-lg"><FileText size={16} className="text-slate-600" /></div>
                <div>
                  <p className="text-sm font-medium text-slate-900">{doc.title}</p>
                  <p className="text-xs text-slate-500">{doc.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs">{doc.category}</span>
                <span className="text-xs text-slate-500">{doc.readTime}</span>
                <ChevronRight size={16} className="text-slate-400" />
              </div>
            </div>
          </CardWrapper>
        ))}
      </div>
    </div>
  );
}
