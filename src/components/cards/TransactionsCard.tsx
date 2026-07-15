"use client";

import { useState, useMemo } from "react";
import { CreditCard, Wallet, Calendar } from "lucide-react";

import CardWrapper from "./CardWrapper";

type Transaction = {
  id: string;
  type: "credit-card" | "bank" | "wallet";
  name: string;
  amount: number;
  profit?: number;
  method: string;
};

const RAW_DATA: Transaction[] = [
  { id: "1", type: "credit-card", name: "Credit Card", amount: -2500, profit: 0, method: "Digital payment" },
  { id: "2", type: "bank", name: "Bank Transfer", amount: -1300, profit: 0, method: "Digital payment" },
  { id: "3", type: "wallet", name: "Wallet", amount: -440, profit: 0, method: "Digital payment" },
  { id: "4", type: "credit-card", name: "Refund - Credit Card", amount: 0, profit: 750, method: "Refund" },
  { id: "5", type: "bank", name: "Interest - Bank", amount: 0, profit: 125, method: "Interest" },
];

type PeriodKey = "30d" | "7d" | "today";
const PERIODS: Record<PeriodKey, string> = {
  "30d": "Last 30 Days",
  "7d": "Last 7 Days",
  today: "Today",
};

type TxFilterKey = "all" | "credit-card" | "bank" | "wallet";
const TX_FILTERS: Record<TxFilterKey, string> = {
  all: "All",
  "credit-card": "Credit Card",
  bank: "Bank",
  wallet: "Wallet",
};

function iconFor(type: Transaction["type"]) {
  switch (type) {
    case "credit-card":
      return <CreditCard size={16} className="text-slate-600" />;
    case "bank":
      return <Wallet size={16} className="text-slate-600" />;
    case "wallet":
      return <Wallet size={16} className="text-slate-600" />;
    default:
      return <Wallet size={16} className="text-slate-600" />;
  }
}

export default function TransactionsCard() {
  const [period, setPeriod] = useState<PeriodKey>("30d");
  const [txFilter, setTxFilter] = useState<TxFilterKey>("all");

  const displayed = useMemo(() => {
    let data = [...RAW_DATA];
    if (txFilter !== "all") {
      data = data.filter((d) => d.type === txFilter);
    }
    return data;
  }, [txFilter]);

  const netTotal = displayed.reduce(
    (sum, cur) => sum + cur.amount + (cur.profit ?? 0),
    0
  );

  return (
    <CardWrapper className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-900">Transactions</h3>
        </div>
        <div className="flex gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as PeriodKey)}
            className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.entries(PERIODS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
          <select
            value={txFilter}
            onChange={(e) => setTxFilter(e.target.value as TxFilterKey)}
            className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.entries(TX_FILTERS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        {displayed.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg">{iconFor(tx.type)}</div>
              <div>
                <p className="text-sm font-medium text-slate-900">{tx.name}</p>
                <p className="text-xs text-slate-500">{tx.method}</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span
                className={`text-sm font-medium ${
                  tx.amount > 0 ? "text-emerald-600" : tx.amount < 0 ? "text-red-600" : "text-slate-500"
                }`}
              >
                {tx.amount === 0 ? "-" : `${tx.amount > 0 ? "+" : "-"}₹${Math.abs(tx.amount).toLocaleString()}`}
              </span>
              {(tx.profit ?? 0) !== 0 && (
                <span className="text-xs text-emerald-600">
                  Profit: +₹{tx.profit?.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100">
        <p className={`text-sm font-medium ${netTotal >= 0 ? "text-emerald-600" : "text-red-600"}`}>
          Net {netTotal >= 0 ? "gain" : "outflow"}: {netTotal >= 0 ? "+" : "-"}₹{Math.abs(netTotal).toLocaleString()}
        </p>
      </div>
    </CardWrapper>
  );
}
