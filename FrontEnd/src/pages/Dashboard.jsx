// ─────────────────────────────────────────────────────────────────
//  Dashboard.jsx
// ─────────────────────────────────────────────────────────────────
import { TbPigMoney } from "react-icons/tb";
import { RiMenuSearchLine } from "react-icons/ri";
import { SiAuth0 } from "react-icons/si";
import { useState } from "react";
import BalanceCard from "../components/BalanceCard";
import TxRow from "../components/TxRow";
import TransactionChart from "../components/TransactionChart";
import { fmt } from "../data/helpers";
import { CAT_META, STATS_DATA } from "../data/constants";

import SmartCard from "../components/SmartCard";


export default function Dashboard({ transactions, stats, onDelete, setTab, profile }) {
  const [chartTab, setChartTab] = useState("Xərc");
  const income  = stats?.totalIncome  || 0;
  const expense = stats?.totalExpense || 0;
  const balance = stats?.balance      || 0;
  const recent = transactions.slice(0, 5);

  const chartTotal = transactions
    .filter((t) => (chartTab === "income" ? t.amount > 0 : t.amount < 0))
    .reduce((s, t) => s + Math.abs(t.amount), 0);

  const byCategory = Object.entries(
    transactions
      .filter((t) => t.amount < 0)
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
        return acc;
      }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
            <div>
              <h1 className="flex gap-1.5 text-2xl font-extrabold text-gray-100/50">
                {(() => {
                  const hour = new Date().getHours();
                  let greeting = "";

                  if (hour >= 5 && hour < 12) {
                    greeting = "Səhəriniz xeyir";
                  } else if (hour >= 12 && hour < 18) {
                    greeting = "Günortanız xeyir";
                  } else {
                    greeting = "Axşamınız xeyir";
                  }

                  return `${greeting}, ${profile.firstName} `;
                })()}
                <SiAuth0 className="text-green-600 mt-1" />
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
              Gəlir və Xərclərinizə Ümumi Baxış
              </p>
            </div>
        
      <BalanceCard income={income} expense={expense} balance={balance} setTab={setTab} />

      <SmartCard 
        transactions={transactions} 
        fmt={fmt} 
        expense={expense} 
        balance={balance} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">

        {/* Chart */}
        <div className="bg-gray-900/70 backdrop-blur-sm rounded-3xl px-6 pt-6 pb-2 shadow-sm border border-white/5">
          <div className="flex items-center justify-between mb-5">
            <div>
            <p className="text-xs text-gray-500">Yanvar {new Date().getFullYear()} — Dekabr {new Date().getFullYear()}</p>
              <p className="text-2xl font-extrabold text-gray-100">{fmt(chartTotal)}</p>
            </div>
            <div className="flex bg-gray-800 rounded-xl p-1 gap-1">
              {["Gəlir", "Xərc"].map((t) => (
                <button
                  key={t}
                  onClick={() => setChartTab(t)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer border-none transition-all
                    ${chartTab === t ? "text-white shadow-sm" : "bg-transparent text-gray-500 hover:text-gray-300"}`}
                  style={chartTab === t ? {
                    background: t === "Gəlir"
                      ? "linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.5))"
                      : "linear-gradient(135deg, rgba(248, 113, 113, 0.5),  rgba(220, 38, 38, 0.5),    rgba(127, 29, 29, 0.5)",
                  } : {}} >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <TransactionChart transactions={transactions} tab={chartTab} height={300} />
        </div>

        {/* Son əməliyyatlar */}
        <div className="bg-gray-900/70 backdrop-blur-sm rounded-3xl p-5 shadow-sm border border-white/5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-gray-100">Son Əməliyyatlar</p>
            <button
              onClick={() => setTab("transactions")}
              className="flex gap-1 text-xs font-semibold text-green-400 hover:text-green-300 bg-transparent border-none cursor-pointer" >
              Hamsına Bax <RiMenuSearchLine className="text-[20px]" />
            </button>
          </div>
          <div className="flex-1 divide-y divide-gray-800">
            {recent.length === 0 ? (
              <p className="text-center text-gray-600 text-sm py-8">Əməliyyat Daxil Edilməyib</p>
            ) : (recent.map((tx, i) => (
                <TxRow key={tx.id} tx={tx} onDelete={onDelete} animDelay={i * 40} />
              ))
            )}
          </div>
        </div>
      </div>

      {/* TOP CATEGORIES */}
      {byCategory.length > 0 && (
        <div className="bg-gray-900/70 rounded-3xl p-6 border border-white/5">
          <p className="font-bold text-gray-100 mb-4">Ən Çox Xərclənən Kateqoriyalar</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {byCategory.map(([cat, amount]) => {
              const meta = CAT_META[cat] || { icon: TbPigMoney, color: "#6b7280" };
              const Icon = meta.icon;
              const pct = expense ? Math.round((amount / expense) * 100) : 0;
              return (
                <div key={cat} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 flex items-center justify-center rounded-xl" style={{ background: meta.color + "22" }}>
                      <Icon color={meta.color} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-200">{cat}</p>
                      <p className="text-xs text-gray-500">{fmt(amount)}</p>
                    </div>
                  </div>
                  <div className="h-1.5 bg-gray-800 rounded-full">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: meta.color }} />
                  </div>
                  <p className="text-xs text-gray-500">{pct}%</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}