// ─────────────────────────────────────────────────────────────────
//  helpers.js
//  Yenidən istifadə olunan utility funksiyalar burdadir
// ─────────────────────────────────────────────────────────────────

export const fmt = (n) =>
  `${n.toLocaleString('en', { minimumFractionDigits: 2 })}₼`

export const todayStr = () => {
  const d = new Date()
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
}

export const fmtDate = (str) => {
  const [year, month, day] = str.split('-').map(Number)
  const d = new Date(year, month-1, day) 
  const diff = Math.floor((Date.now() - d) / 86400000)

  const currentYear = new Date().getFullYear()
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  return d.toLocaleDateString('en', { month: 'short', day: 'numeric',...(year !== currentYear && { year: 'numeric' }),
})}

export const calcStats = (list) => {
  const income  = list.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0)
  const expense = list.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0)
  return { income, expense, balance: income - expense }
}

export const maskCard = (number) => {
  const last4 = number.replace(/\s/g, '').slice(-4)
  return `**** ${last4}`
}

