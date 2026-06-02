// ─────────────────────────────────────────────────────────────────
//  BalanceCard.jsx
// ─────────────────────────────────────────────────────────────────
import { IoMdAddCircleOutline } from "react-icons/io";
import { TbMoneybagPlus, TbMoneybagMinus  } from "react-icons/tb";
import { fmt } from '../data/helpers'
 
export default function BalanceCard({ income, expense, balance, setTab }) {
  return (
    <div
      className="rounded-3xl p-6 text-white shadow-xl shadow-black/40 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.5))' }} >
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
 
      <button
        onClick={() => setTab('add')}
        className="hidden md:flex absolute top-5 right-5 z-10 items-center gap-1.5 px-4 py-2 rounded-xl text-[15px] font-bold text-green-700 bg-white/90 hover:bg-white active:scale-95 transition-all shadow-md cursor-pointer border-none" >
         Əməliyyat Əlavə Et
      </button>
 
      <p className="text-sm font-medium text-white/80 mb-1 relative z-10">Ümumi Balans</p>
      <p className="text-5xl font-extrabold mb-6 relative z-10">{fmt(balance)}</p>
 
      <div className="flex gap-10 relative z-10">
        <div>
          <div className="flex items-center gap-1.5 text-white/70 text-xs mb-1">
            <span className="w-5 h-5 flex items-center justify-center text-[17px]"><TbMoneybagPlus /></span>
            Gəlir
          </div>
          <p className="text-lg font-bold">{fmt(income)}</p>
        </div>
        <div>
          <div className="flex items-center gap-1.5 text-white/70 text-xs mb-1">
            <span className="w-5 h-5 flex items-center justify-center text-[17px]"><TbMoneybagMinus /></span>
            Xərclər
          </div>
          <p className="text-lg font-bold">{fmt(expense)}</p>
        </div>
      </div>
    </div>
  )
}