import { CAT_META } from "../data/constants";
import { fmt, fmtDate } from "../data/helpers";
import { TbPigMoney } from "react-icons/tb";

export default function TxRow({ tx, onDelete, animDelay = 0 }) {
  const meta = CAT_META[tx.category] || {
    icon: TbPigMoney,
    color: "#6b7280",
  }
  const Icon = meta.icon; 
  const isIncome = tx.amount > 0;

  return (
    <div
      className="flex items-center gap-3 py-3 px-2 group rounded-2xl hover:bg-gray-800/50 transition-colors"
      style={{ animation: `fadeUp .3s ease ${animDelay}ms both` }} >
      <div
        className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl shrink-0"
        style={{ background: meta.color + "22" }} >
        <Icon size={20} color={meta.color} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-200 truncate">
          {tx.category}
        </p>

        <p className="text-xs text-gray-500 truncate">
          {fmtDate(tx.date)} · {tx.note} 
        </p>
      </div>

      <p
        className={`text-sm font-bold shrink-0 ${
          isIncome ? "text-emerald-400" : "text-red-400"
        }`} >
        {isIncome ? "+" : "-"}
        {fmt(Math.abs(tx.amount))}
      </p>

      <button
        onClick={() => onDelete(tx.id)}
        className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-xl flex items-center justify-center text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-all bg-transparent border-none cursor-pointer text-sm shrink-0"
        title="Delete" >
        ✕
      </button>
    </div>
  );
}