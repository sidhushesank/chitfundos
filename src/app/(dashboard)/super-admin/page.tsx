import CardWrapper from "@/components/cards/CardWrapper";
import RevenueChartCard from "@/components/cards/RevenueChartCard";
import RadialStatsCard from "@/components/cards/RadialStatsCard";
import { Users, Building2, DollarSign, Activity, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function SuperAdminDashboard() {
  const stats = [
    {
      title: "Total Organizers",
      value: "24",
      change: "+12%",
      isPositive: true,
      icon: Building2,
      color: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Active Members",
      value: "1,429",
      change: "+8.2%",
      isPositive: true,
      icon: Users,
      color: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Total Revenue",
      value: "$48,392",
      change: "+23.1%",
      isPositive: true,
      icon: DollarSign,
      color: "bg-violet-50",
      iconColor: "text-violet-600",
    },
    {
      title: "Active Chits",
      value: "156",
      change: "+4.3%",
      isPositive: true,
      icon: Activity,
      color: "bg-amber-50",
      iconColor: "text-amber-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500 mt-1">Welcome back! Here is what is happening across the platform.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <CardWrapper key={stat.title} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  {stat.isPositive ? (
                    <ArrowUpRight size={14} className="text-emerald-600" />
                  ) : (
                    <ArrowDownRight size={14} className="text-red-600" />
                  )}
                  <span
                    className={`text-sm font-medium ${
                      stat.isPositive ? "text-emerald-600" : "text-red-600"
                    }`}
                  >
                    {stat.change}
                  </span>
                  <span className="text-sm text-slate-500 ml-1">vs last month</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon size={20} className={stat.iconColor} />
              </div>
            </div>
          </CardWrapper>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChartCard />
        </div>
        <div className="space-y-6">
          <RadialStatsCard />
        </div>
      </div>
    </div>
  );
}
