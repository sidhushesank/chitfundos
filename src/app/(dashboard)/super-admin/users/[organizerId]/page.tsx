import CardWrapper from "@/components/cards/CardWrapper";
import { Users, DollarSign, AlertTriangle, CheckCircle, ArrowLeft, Phone, Ban } from "lucide-react";
import Link from "next/link";

async function getOrganizerDetails(id: string) {
  return {
    id,
    name: "Rajesh Kumar",
    company: "RK Chits",
    stats: {
      totalRevenue: 125000,
      pendingDues: 15000,
      activeMembers: 120,
      totalChits: 5,
    },
    recentChits: [
      { id: 101, name: "₹5 Lakh Group A", members: 25, status: "Running", nextBid: "2023-11-15" },
      { id: 102, name: "₹1 Lakh Group B", members: 10, status: "Completed", nextBid: "-" },
    ],
    recentMembers: [
      { id: 1, name: "Amit Patel", phone: "9876543210", joined: "2023-01-10", status: "Active" },
      { id: 2, name: "Sneha Gupta", phone: "9123456789", joined: "2023-02-15", status: "Defaulted" },
    ],
  };
}

export default async function OrganizerDetailPage({ params }: { params: { organizerId: string } }) {
  const org = await getOrganizerDetails(params.organizerId);

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${org.stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Pending Dues",
      value: `₹${org.stats.pendingDues.toLocaleString()}`,
      icon: AlertTriangle,
      color: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      title: "Active Members",
      value: org.stats.activeMembers.toString(),
      icon: Users,
      color: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Total Chits",
      value: org.stats.totalChits.toString(),
      icon: CheckCircle,
      color: "bg-violet-50",
      iconColor: "text-violet-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/super-admin/users"
            className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{org.name}</h1>
            <p className="text-slate-500">{org.company} • ID: {org.id}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
            <Phone size={16} />
            Contact
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
            <Ban size={16} />
            Suspend
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <CardWrapper key={stat.title} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon size={20} className={stat.iconColor} />
              </div>
            </div>
          </CardWrapper>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Chits Table */}
        <CardWrapper className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Active Chit Groups</h3>
          <div className="space-y-3">
            {org.recentChits.map((chit) => (
              <div
                key={chit.id}
                className="flex justify-between items-center p-4 bg-slate-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-slate-900">{chit.name}</p>
                  <p className="text-xs text-slate-500">
                    {chit.members} Members • Next Bid: {chit.nextBid}
                  </p>
                </div>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    chit.status === "Running"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {chit.status}
                </span>
              </div>
            ))}
          </div>
        </CardWrapper>

        {/* Recent Members Table */}
        <CardWrapper className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Members</h3>
          <div className="space-y-3">
            {org.recentMembers.map((member) => (
              <div
                key={member.id}
                className="flex justify-between items-center p-4 bg-slate-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-slate-900">{member.name}</p>
                  <p className="text-xs text-slate-500">{member.phone}</p>
                </div>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    member.status === "Active"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {member.status}
                </span>
              </div>
            ))}
          </div>
        </CardWrapper>
      </div>
    </div>
  );
}
