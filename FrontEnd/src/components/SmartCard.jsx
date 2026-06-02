import { useState } from "react";
import { RiCloseLine } from "react-icons/ri";
import { IoStatsChart } from "react-icons/io5";
import { FaRegCalendarCheck } from "react-icons/fa";
import { LuListChecks } from "react-icons/lu";
import { GoGoal } from "react-icons/go";
import { STATS_DATA } from "../data/constants";

const ICON_MAP = {
  daily: IoStatsChart,
  projection: FaRegCalendarCheck,
  savings: LuListChecks,
  goal: GoGoal
}

export default function SmartCard({ transactions, fmt, expense, balance}) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [goal, setGoal] = useState({
    name: "",
    price: ""
  })

  const stats = STATS_DATA( transactions, fmt, expense, balance, goal );
    const handleClose = () => {
    setIsModalOpen(false);
  }

  const handlePriceChange = (e) => {
    const value = e.target.value

    setGoal({
      ...goal,
      price: value === "" ? "" : Number(value)
    })
  }

  return (
    <>
      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = ICON_MAP[s.type];

          return (
            <div
              key={s.id}
              onClick={() => s.isGoal && setIsModalOpen(true)}
              className={` group relative overflow-hidden p-5 rounded-2xl border transition-all duration-300 backdrop-blur-md hover:-translate-y-1 hover:shadow-2xl
                ${
                  s.isGoal
                    ? ` bg-emerald-950/10 border-emerald-500/20 cursor-pointer hover:border-emerald-500/50` : ` bg-gray-900/60 border-white/5 `
                }
              `}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(circle at top right, rgba(16,185,129,0.12), transparent 60%)"
                }}
              />

              <div className="relative flex justify-between items-start mb-4">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center bg-white/5 border border-white/5"
                  style={{ color: s.color }}
                >
                  <Icon size={20} />
                </div>
              </div>

              <p className="relative text-[10px] text-gray-500 font-black uppercase tracking-[0.25em]">
                {s.label}
              </p>

              <h3
                className={` relative text-2xl font-black mt-2 tracking-tight
                  ${
                    s.isGoal
                      ? "text-emerald-400"
                      : "text-white"
                  }
                `}
              >
                {s.value}
              </h3>

              <p className="relative text-[11px] text-gray-400 mt-2 leading-relaxed opacity-80">
                {s.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" >
          <div className="absolute inset-0 bg-black/30 backdrop-blur-md" onClick={handleClose} />

          <div className="relative w-full max-w-sm rounded-[2rem] border border-white/5  backdrop-blur-xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.9)]"
            style={{
              animation: "slideUp .25s ease both",
              background: 'rgba(0,0,0,0.6)'
            }}
          >
            <button
              onClick={handleClose}
              className="absolute top-5 right-5 text-gray-500 hover:text-white transition-colors"
            >
              <RiCloseLine size={24} />
            </button>

            <div className="mb-6">
              <h2 className="text-2xl font-black text-white/80 tracking-tight">
                Hədəf Təyin Et
              </h2>

              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                Nə almaq istədiyini və qiymətini daxil et.
              </p>
            </div>

            {/* FORM */}
            <div className="space-y-5">

              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] ml-1">
                  Nə Alacaqsan?
                </label>

                <input autoFocus type="text" value={goal.name} onChange={(e) =>
                    setGoal({
                      ...goal,
                      name: e.target.value
                    })
                  }
                  placeholder="MacBook, Səyahət və s."
                  className=" w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-all focus:border-emerald-500/50 focus:bg-white/[0.07] " />
              </div>

              {/* PRICE */}
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] ml-1 ">
                  Məbləğ (₼)
                </label>

                <input
                  type="number"
                  value={goal.price}
                  onChange={handlePriceChange}
                  placeholder="0.00"
                  className=" w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white 
                    outline-none transition-all focus:border-emerald-500/50 focus:bg-white/[0.07] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none "
                />
              </div>

              {/* ACTION */}
              <button
                onClick={handleClose}
                className=" w-full rounded-xl active:scale-[0.98] transition-all py-3.5 font-black text-white shadow-lg shadow-emerald-900/30 "
                style={{ background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.5))'}}
              >
                Hesabla
              </button>
            </div>
          </div>
        </div>
      )}

  
      <style>
        {`@keyframes slideUp {  from {    opacity: 0;    transform: translateY(20px) scale(0.97);  to {    opacity: 1;    transform: translateY(0) scale(1);}}
        `}
      </style>
    </>
  );
}