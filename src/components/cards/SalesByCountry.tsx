"use client";

import { useState, useMemo } from "react";
import { MapPin, ChevronDown, ChevronUp } from "lucide-react";

import CardWrapper from "./CardWrapper";

type StateInfo = {
  name: string;
  sales: string;
  details: { orders: string; avgOrder: string };
};

type PeriodKey = "30d" | "5d" | "3d";

const PERIOD_DATA: Record<PeriodKey, StateInfo[]> = {
  "30d": [
    { name: "Telangana", sales: "$867k", details: { orders: "5,200", avgOrder: "$167" } },
    { name: "Andhra Pradesh", sales: "$1.2M", details: { orders: "8,950", avgOrder: "$134" } },
    { name: "Karnataka", sales: "$570k", details: { orders: "3,600", avgOrder: "$158" } },
    { name: "Maharashtra", sales: "$2.3M", details: { orders: "14,500", avgOrder: "$159" } },
    { name: "Gujarat", sales: "$430k", details: { orders: "2,800", avgOrder: "$154" } },
  ],
  "5d": [
    { name: "Telangana", sales: "$180k", details: { orders: "1,080", avgOrder: "$167" } },
    { name: "Andhra Pradesh", sales: "$260k", details: { orders: "2,150", avgOrder: "$121" } },
    { name: "Karnataka", sales: "$130k", details: { orders: "820", avgOrder: "$158" } },
    { name: "Maharashtra", sales: "$520k", details: { orders: "3,300", avgOrder: "$158" } },
    { name: "Gujarat", sales: "$100k", details: { orders: "630", avgOrder: "$158" } },
  ],
  "3d": [
    { name: "Telangana", sales: "$110k", details: { orders: "650", avgOrder: "$169" } },
    { name: "Andhra Pradesh", sales: "$150k", details: { orders: "950", avgOrder: "$158" } },
    { name: "Karnataka", sales: "$80k", details: { orders: "500", avgOrder: "$160" } },
    { name: "Maharashtra", sales: "$300k", details: { orders: "1,900", avgOrder: "$158" } },
    { name: "Gujarat", sales: "$57k", details: { orders: "360", avgOrder: "$158" } },
  ],
};

type FilterKey = PeriodKey;
const FILTERS: Record<FilterKey, string> = {
  "30d": "Last 30 Days",
  "5d": "Last 5 Days",
  "3d": "Last 3 Days",
};

export default function SalesByCountry() {
  const [filter, setFilter] = useState<FilterKey>("30d");
  const [openRow, setOpenRow] = useState<string | null>(null);

  const displayed = useMemo(() => {
    return [...PERIOD_DATA[filter]].sort(
      (a, b) => parseFloat(b.sales.replace(/[$,kM]/g, "")) - parseFloat(a.sales.replace(/[$,kM]/g, ""))
    );
  }, [filter]);

  const toggleRow = (name: string) => {
    setOpenRow((prev) => (prev === name ? null : name));
  };

  const handleFilterChange = (newFilter: FilterKey) => {
    setFilter(newFilter);
    setOpenRow(null);
  };

  return (
    <CardWrapper className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-900">Sales by State</h3>
        </div>
        <select
          value={filter}
          onChange={(e) => handleFilterChange(e.target.value as FilterKey)}
          className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {Object.entries(FILTERS).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        {displayed.map((state) => (
          <div key={state.name} className="border-b border-slate-100 last:border-0 pb-2 last:pb-0">
            <div
              className="flex items-center justify-between cursor-pointer p-2 rounded-lg hover:bg-slate-50 transition-colors"
              onClick={() => toggleRow(state.name)}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                  <MapPin size={14} className="text-slate-600" />
                </div>
                <span className="text-sm font-medium text-slate-900">{state.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">{state.sales}</span>
                {openRow === state.name ? (
                  <ChevronUp size={16} className="text-slate-400" />
                ) : (
                  <ChevronDown size={16} className="text-slate-400" />
                )}
              </div>
            </div>
            {openRow === state.name && (
              <div className="ml-10 mt-1 p-2 bg-slate-50 rounded-lg text-xs text-slate-600">
                <p><span className="font-medium">Orders:</span> {state.details.orders}</p>
                <p><span className="font-medium">Avg. Order:</span> {state.details.avgOrder}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </CardWrapper>
  );
}
