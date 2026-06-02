// ─────────────────────────────────────────────────────────────────
//  AddTransaction.jsx
// ─────────────────────────────────────────────────────────────────
import { useState } from 'react'
import { CATEGORIES, CAT_META } from '../data/constants'

export default function AddTransaction({ onAdd }) {
  const [type, setType]     = useState('expense')
  const [amount, setAmount] = useState('')
  const [category, setCat]  = useState('')
  const [note, setNote]     = useState('')
  const [saved, setSaved]   = useState(false)

  const handleSubmit = async () => {
    const a = parseFloat(amount)
    if (!a || a <= 0 || !category) return
    try {
      await onAdd({
        category,
        note:   note.trim() || category,
        amount: type === 'expense' ? -a : a,
        date:   new Date().toISOString().slice(0, 10),
      })
      setAmount(''); setCat(''); setNote('')
      setSaved(true)
      setTimeout(() => setSaved(false), 1000)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="max-w-lg flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-100">
          {type === 'expense' ? 'Add Expense' : 'Add Income'}
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">Record a new transaction</p>
      </div>

      {/* Toggle */}
      <div className="flex bg-gray-900/70 rounded-2xl p-1.5 gap-2 shadow-sm border border-white/5">
        {['expense', 'income'].map(t => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold cursor-pointer border-none transition-all
              ${type === t ? 'text-white shadow-md shadow-black/40' : 'bg-transparent text-gray-500 hover:text-gray-300'}`}
            style={type === t ? { background: 'linear-gradient(135deg,#4ade80,#16a34a,#14532d)' } : {}}
          >
            {t === 'expense' ? 'Xərc' : 'Gəlir'}
          </button>
        ))}
      </div>

      {/* Məbləğ */}
      <div className="bg-gray-900/70 rounded-3xl shadow-sm border border-white/5 px-6 py-5 flex items-center gap-3">
        <span className="text-3xl font-extrabold text-gray-700">$</span>
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="0.00"
          className="flex-1 text-4xl font-extrabold text-gray-100 outline-none border-none bg-transparent placeholder-gray-700 w-full 
          "
        />
      </div>

      {/* Kateqoriya */}
      <div className="bg-gray-900/70 rounded-2xl shadow-sm border border-white/5 px-5 py-4 flex items-center gap-3">
        
        <select
          value={category}
          onChange={e => setCat(e.target.value)}
          className="flex-1 text-sm font-medium text-gray-200 outline-none border-none bg-transparent cursor-pointer appearance-none"
        >
          <option value="" disabled className="bg-gray-900">Select Category</option>
          {CATEGORIES.map(c => <option key={c} className="bg-gray-900">{c}</option>)}
        </select>
        {category && <span className="text-xl">{CAT_META[category]?.icon}</span>}
      </div>

      {/* Qeyd */}
      <div className="bg-gray-900/70 rounded-2xl shadow-sm border border-white/5 px-5 py-4 flex items-center gap-3">

        <input
          value={note}
          onChange={e => setNote(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="Note (optional)"
          className="flex-1 text-sm font-medium text-gray-200 outline-none border-none bg-transparent placeholder-gray-600"
        />
      </div>

      {/* Tarix */}
      <div className="bg-gray-900/70 rounded-2xl shadow-sm border border-white/5 px-5 py-4 flex items-center gap-3">
        
        <span className="text-sm font-medium text-gray-500">
          Today — {new Date().toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}
        </span>
      </div>

      {/* Saxla */}
      <button
        onClick={handleSubmit}
        className={`py-4 rounded-3xl font-bold text-base border-none cursor-pointer active:scale-95 transition-all shadow-lg
          ${saved ? 'bg-emerald-500 text-white shadow-emerald-900' : 'text-white shadow-black/40'}`}
        style={!saved ? { background: 'linear-gradient(135deg,#4ade80,#16a34a,#14532d)' } : {}}
      >
        {saved ? '✓ Saved!' : 'SAVE'}
      </button>
    </div>
  )
}