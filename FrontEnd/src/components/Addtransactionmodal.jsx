import { TbPigMoney } from "react-icons/tb";
import { useState } from 'react';
import { CAT_META } from '../data/constants';

const today = () => {
  const d = new Date()
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
}

export default function AddTransactionModal({ isOpen, onClose, onAdd }) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCat] = useState('');
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);
  const [date, setDate] = useState(today());

  const filteredCategories = Object.keys(CAT_META)
    .filter(key => CAT_META[key].type === type);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    const a = parseFloat(amount);
    if (!a || a <= 0 || !category) return;

    try {
      await onAdd({
        category,
        note: note.trim() || category,
        amount: type === 'expense' ? -a : a,
        date,
      });

      setAmount('');
      setCat('');
      setNote('');
      setDate(today());
      setSaved(true);

      setTimeout(() => {
        setSaved(false);
        onClose();
      }, 1200);

    } catch (err) {
      console.error(err);
    }
  };

  const handleClose = () => {
    setAmount('');
    setCat('');
    setNote('');
    setDate(today()); 
    setType('expense');
    setSaved(false);
    onClose();
  };

  const meta = CAT_META[category] || {
    icon: TbPigMoney,
    color: "#6b7280",
  };
  const Icon = meta.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(9px)' }}
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-rgba(0,0,0,0.9) border backdrop-blur-md border-white/5 rounded-3xl shadow-8xl p-6 flex flex-col gap-5"
        onClick={e => e.stopPropagation()}
        style={{ animation: 'slideUp .25s ease both' }}
      >

        {/* Başlıq */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-gray-100">
              {type === 'expense' ? 'Xərc Əlavə Et' : 'Gəlir Əlavə Et'}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
            Yeni ödəniş/xərc qeyd et
            </p>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 text-sm cursor-pointer border-none transition"
          >
            ✕
          </button>
        </div>

        {/* Toggle */}
        <div className="flex bg-white/5  rounded-2xl p-1.5 gap-2">
          {['expense', 'income'].map(t => (
            <button
              key={t}
              onClick={() => { setType(t); setCat(''); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all
                ${type === t ? 'text-white shadow-md' : 'text-gray-500 hover:text-gray-300'}`}
              style={type === t ? {
                background: t === 'income'
                  ? 'linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.5))'
                  : 'linear-gradient(135deg, rgba(248, 113, 113, 0.5),  rgba(220, 38, 38, 0.5),    rgba(127, 29, 29, 0.5)'
                  
              } : {}}
            >
              {t === 'expense' ? 'Xərc' : 'Gəlir'}
            </button>
          ))}
        </div>

        {/* Məbləğ */}
        <div className="bg-white/5 border border-white/10  focus-within:border-emerald-500/50 focus-within:bg-white/[0.07] rounded-2xl px-5 py-3 flex items-center gap-3">
          <span className="text-2xl font-extrabold text-gray-600">₼</span>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            placeholder="0.00"
            className="flex-1 text-3xl font-extrabold text-gray-100 outline-none bg-transparent placeholder-gray-700 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none "
            autoFocus
          />
        </div>

        {/* Kateqoriya */}
        <div className="bg-white/5 border border-white/10 focus-within:border-emerald-500/50 focus-within:bg-white/[0.07]   rounded-2xl px-5 py-3.5 flex items-center gap-3">
          <select
            value={category}
            onChange={e => setCat(e.target.value)}
            className="flex-1 text-sm font-medium text-gray-200 outline-none bg-transparent cursor-pointer appearance-none"
          >
            <option value="" disabled className="bg-gray-900">Kateqoriya Seç</option>
            {filteredCategories.map(c => (
              <option key={c} value={c} className="bg-gray-900">{c}</option>
            ))}
          </select>
          {category && <span className="text-lg"><Icon style={{ color: meta.color }} /></span>}
        </div>

        {/* Tarix */}
        <div className="bg-white/5 border border-white/10 focus-within:border-emerald-500/50 focus-within:bg-white/[0.07]  rounded-2xl px-5 py-3.5 flex items-center gap-3">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="flex-1 bg-transparent text-gray-200 outline-none text-sm font-medium cursor-pointer"
            style={{ colorScheme: 'dark' }}
          />
          <span className="text-xs text-gray-500 uppercase font-bold">Tarix</span>
        </div>

        {/* Qeyd */}
        <div className="bg-white/5 border border-white/10 focus-within:border-emerald-500/50 focus-within:bg-white/[0.07] rounded-2xl px-5 py-3.5 flex items-center gap-3 transition-all">
          <input
            value={note}
            onChange={e => setNote(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            placeholder="Qeyd (istəyə görə)"
            className="flex-1 text-sm font-medium text-gray-200 outline-none bg-transparent placeholder-gray-600"
          />
        </div>

        {/* Saxla */}
        <button
          onClick={handleSubmit}
          className={`py-3.5 rounded-2xl font-bold transition-all
            ${saved ? 'bg-emerald-500 text-white' : 'text-white shadow-black/40'}`}
          style={!saved ? { background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.5))' } : {}}
        >
          {saved ? '✓ Yadda Saxlanıldı!' : 'Yadda Saxla'}
        </button>

      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}