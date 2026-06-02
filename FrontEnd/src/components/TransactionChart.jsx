// src/components/TransactionChart.jsx

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,} from 'recharts'
import { buildChartData } from '../data/constants.js'


export default function TransactionChart({ transactions, tab, height }) {
  const chartData    = buildChartData(transactions)
  const currentMonth = new Date().getMonth()

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chartData} barCategoryGap="20%">
        <defs>
          <linearGradient id="tGradI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="50%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
          <linearGradient id="tGradE" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="50%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#1f2937" />
        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          interval={0}
          tick={{
            fontSize: window.innerWidth < 768 ? 8 : 12,
            fontWeight: 'bold',
            fill: '#4b5563',
          }}
          tickFormatter={(month) => month.slice(0, 4)} // sadəcə ilk 3 hərf
        />
        <YAxis hide />
        <Tooltip
          cursor={{ fill: '#1f2937', radius: 8 }}
          contentStyle={{ borderRadius: 10, border: 'none', fontSize: 12, background: '#f3f4f6', color: '#111827', boxShadow: '0 4px 20px #0004' }}


          
        // undifined



        formatter={(v, props) => props.month ? `${props.month}: ${v.toFixed(2)}₼` : `${v.toFixed(2)}₼`}


        // formatter={(v, props) => [`${props.month} : ${v.toFixed(2)}₼`, '']}
        // labelStyle={{ display: 'none' }}
        />
        {tab === 'Gəlir'
          ? <Bar dataKey="Gəlir" radius={[8, 8, 0, 0]}>
              {chartData.map((_, i) => (
                <Cell key={i} fill={i === currentMonth ? 'url(#tGradI)' : '#14532d55'} />
              ))}
            </Bar>
          : <Bar dataKey="Xərc" radius={[8, 8, 0, 0]}>
              {chartData.map((_, i) => (
                <Cell key={i} fill={i === currentMonth ? 'url(#tGradE)' : '#dc262633'} />
              ))}
            </Bar>
        }
      </BarChart>
    </ResponsiveContainer>
  )
}