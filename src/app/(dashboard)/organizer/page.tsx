"use client";

import { useMemo } from "react";
import DashboardGrid from "@/components/dashboard/DashboardGrid";
import { TopCard, LeftLarge, CenterLarge, RightSmall, BottomCard } from "@/components/dashboard/slots";

import TotalRevenueCard from "@/components/cards/TotalRevenueCard";
import SendFormsCard from "@/components/cards/SendFormsCard";
import OrdersCard from "@/components/cards/OrdersCard";
import PaymentHistoryCard from "@/components/cards/PaymentHistoryCard";
import RevenueChartCard from "@/components/cards/RevenueChartCard";
import RadialStatsCard from "@/components/cards/RadialStatsCard";
import SalesByCountry from "@/components/cards/SalesByCountry";
import TransactionsCard from "@/components/cards/TransactionsCard";
import TotalEarningsCard from "@/components/cards/TotalEarningsCard";

export default function OrganizerPage() {
  const fullYearData = useMemo(() => {
    const base = 800;
    const arr: number[] = [];
    for (let i = 0; i < 365; i++) {
      const pseudoRandom = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const randomFluct = Math.round((pseudoRandom - Math.floor(pseudoRandom)) * 200 - 100);
      const value = Math.max(0, base + randomFluct + i * 3);
      arr.push(value);
    }
    return arr;
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Organizer Dashboard</h1>
        <p className="text-slate-500 mt-1">Overview of your chit fund operations</p>
      </div>

      <DashboardGrid>
        <TopCard>
          <TotalRevenueCard />
        </TopCard>
        <TopCard>
          <SendFormsCard />
        </TopCard>
        <TopCard>
          <OrdersCard />
        </TopCard>

        <LeftLarge>
          <PaymentHistoryCard />
        </LeftLarge>
        <CenterLarge>
          <RevenueChartCard />
        </CenterLarge>
        <RightSmall>
          <RadialStatsCard />
        </RightSmall>

        <BottomCard>
          <SalesByCountry />
        </BottomCard>
        <BottomCard>
          <TransactionsCard />
        </BottomCard>
        <BottomCard>
          <TotalEarningsCard data={fullYearData} periodLabel="Last 30 Days" />
        </BottomCard>
      </DashboardGrid>
    </div>
  );
}
