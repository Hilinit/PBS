// ─────────────────────────────────────────────────────────────────
//  Transactions.jsx
// ─────────────────────────────────────────────────────────────────
import TransactionChart from '../components/TransactionChart'

import { useState } from 'react'

import TxRow from '../components/TxRow'
import { fmt } from '../data/helpers'

export default function Transactions({ transactions, stats, onDelete }) {
  const [tab, setTab] = useState('Xərc')

  const income  = stats?.totalIncome  || 0
  const expense = stats?.totalExpense || 0

  const filtered = transactions.filter(t =>
    tab === 'Gəlir' ? t.amount > 0 : t.amount < 0
  )
  const total = filtered.reduce((s, t) => s + Math.abs(t.amount), 0)



  return (
    <div className="flex flex-col gap-6">

      <div>
        <h1 className="text-2xl font-extrabold text-gray-100">Əməliyyatlar</h1>
        <p className="text-sm text-gray-500 mt-0.5">Bütün gəlir və xərc tarixçəniz</p>
      </div>

      {/* Xülasə kartları */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-900/70 rounded-2xl p-5 shadow-sm border border-white/5">
          <p className="text-xs text-gray-500 mb-1">Ümumi gəlir</p>
          <p className="text-2xl font-extrabold text-emerald-400">{fmt(income)}</p>
        </div>
        <div className="bg-gray-900/70 rounded-2xl p-5 shadow-sm border border-white/5">
          <p className="text-xs text-gray-500 mb-1">Ümumi xərc</p>
          <p className="text-2xl font-extrabold text-red-400">{fmt(expense)}</p>
        </div>
      </div>

      {/* Toggle */}
      <div className="flex bg-gray-900/70 rounded-2xl p-1.5 gap-2 shadow-sm border border-white/5 w-full max-w-xs">
        {['Gəlir', 'Xərc'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize cursor-pointer border-none transition-all
              ${tab === t ? 'text-white shadow-md shadow-black/40' : 'bg-transparent text-gray-500 hover:text-gray-300'}`}
            style={tab === t ? t === 'Gəlir'
              ? { background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.5))' }
              : { background: 'linear-gradient(135deg, rgba(248, 113, 113, 0.5),  rgba(220, 38, 38, 0.5),    rgba(127, 29, 29, 0.5)' }
              : {}}
          >
            {t === 'Gəlir' ? 'Gəlir' : 'Xərc'}
          </button>
        ))}
      </div>

      {/* // chart bloku: */}

      <div className="bg-gray-900/70 backdrop-blur-sm rounded-3xl m-0 px-6 pt-6 pb-2 shadow-sm border border-white/5">
        <div className="flex items-end justify-between mb-4">
          <div>
          <p className="text-xs text-gray-500">Yanvar {new Date().getFullYear()} — Dekabr {new Date().getFullYear()}</p>
            <p className="text-2xl font-extrabold text-gray-100">{fmt(total)}</p>
          </div>
          <span className="text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full capitalize">
            {tab}
          </span>
        </div>
        <TransactionChart transactions={transactions} tab={tab} height={300}/>
      </div>

      {/* Tam siyahı */}
      <div className="bg-gray-900/70 backdrop-blur-sm rounded-3xl p-5 shadow-sm border border-white/5">
        <p className="font-bold text-gray-100 mb-3">
          {tab === 'Gəlir' ? 'Gəlir' : 'Xərc'} —{' '}
          <span className="font-normal text-gray-500">{filtered.length} kateqoriya üzrə</span>
        </p>
        <div className="divide-y divide-gray-800">
          {filtered.length === 0
            ? <p className="text-center text-gray-600 text-sm py-10">Heç Bir Əməliyyat Daxil Edilməyib</p>
            : filtered.map((tx, i) => (
                <TxRow key={tx.id} tx={tx} onDelete={onDelete} animDelay={i * 40} />
              ))
          }
        </div>
      </div>
    </div>
  )
}