//Catagory
import {MdOutlineFastfood,MdVolunteerActivism,MdAttractions,MdTravelExplore,} from "react-icons/md";
import { FaShoppingCart, FaCarSide} from "react-icons/fa";
import { IoHome, IoWalletOutline } from "react-icons/io5";
import { TbMoneybagPlus, TbMoneybagMinus} from "react-icons/tb";
import { FiDollarSign } from "react-icons/fi";

export const CAT_META = {
  'Food': {icon: MdOutlineFastfood,color: "#f59e0b",type: "expense",},
  'Shopping': {icon: FaShoppingCart,color: "#ec4899",type: "expense",},
  'Entertainment': {icon: MdAttractions,color: "#ef4444",type: "expense",},
  'Travel': {icon: MdTravelExplore,color: "#0ea5e9",type: "expense",},
  'Health': {icon: MdVolunteerActivism,color: "#22c55e",type: "expense",},
  'Transport': {icon: FaCarSide,color: "#6366f1",type: "expense",},
  'Rent': {icon: IoHome,color: "#f97316",type: "expense",},
  "Other Expense": {icon: TbMoneybagMinus,color: "#84cc16",type: "expense",},
  'Salary': {icon: IoWalletOutline,color: "#14b8a6",type: "income",},
  'Freelance': {icon: FiDollarSign,color: "#a855f7",type: "income",},
  "Other Income": {icon: TbMoneybagPlus,color: "#eab308",type: "income",},
}
export const DEFAULT_PROFILE = {
  firstName:  '',
  lastName:   '',
  profession: '',
  email:      '',
  avatar:     null
}
export const NAV_ITEMS = [
  { id: 'dashboard',    icon: RxDashboard, label: 'Dashboard'    },
  {  id: 'transactions', icon: ImStatsDots, label: 'Əməliyyatlar' },
  { id: 'profile',      icon: CgProfile, label: 'Profil'     },
]

import { RxDashboard } from "react-icons/rx";
import { ImStatsDots } from "react-icons/im";
import { IoIosAddCircle } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

export const MOBILE_NAV_ITEMS = [
  { id: 'dashboard',    icon: RxDashboard, label: 'Dashboard'   },
  { id: 'transactions', icon: ImStatsDots, label: 'Əməliyyatlar' },
  { id: 'add',          icon: IoIosAddCircle, label: 'Əlavə Et'          },
  { id: 'profile',      icon: CgProfile, label: 'Profil'     },
]

import { LuListChecks } from "react-icons/lu";
import { IoStatsChart } from "react-icons/io5";
import { FaRegCalendarCheck } from "react-icons/fa";
import { MdSavings } from "react-icons/md";


// export const STATS_DATA = (transactions, fmt, expense, balance) => [
//   { label: "Transactions", value: transactions.length, icon: LuListChecks, color: "#8b5cf6"},
//   { label: "This Month",value: fmt(expense), icon: FaRegCalendarCheck , color: "#ec4899"},
//   { label: "Avg Expense", value: fmt(expense / (transactions.filter((t) => t.amount < 0).length || 1)), icon: IoStatsChart, color: "#f97316"},
//   { label: "Savings Est.", value: fmt(balance * 0.2), icon: MdSavings, color: "#10b981"},
// ];

//---------------------------------------------------------

 const MONTHS = ['Yanvar','Fevral','Mart','Aprel','May','İyun','İyul','Avqust','Sentyabr','Oktyabr','Noyabr','Dekabr']
  
export function buildChartData(transactions) {
  const map = {}
  MONTHS.forEach((m, i) => { map[i] = { month: m, Gəlir: 0, Xərc: 0 } })
  transactions.forEach(tx => {
    if (!tx.date) return
    const month = new Date(tx.date).getMonth()
    if (tx.amount > 0) map[month].Gəlir  += tx.amount
    else               map[month].Xərc += Math.abs(tx.amount)
  })
  return MONTHS.map((_, i) => map[i])
}

//----------------------------------------------------------

export const STATS_DATA = (transactions, fmt, expense, balance, goal) => {
  const now = new Date();
  const dayOfMonth = now.getDate();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const remainingDays = daysInMonth - dayOfMonth || 1;

  const dailySafe = balance > 0 ? balance / remainingDays : 0;
  const projectedExpense = expense > 0 ? (expense / dayOfMonth) * daysInMonth : 0;
  const estMonthlyIncome = expense + balance;
  const potentialSavings = Math.max(0, estMonthlyIncome - projectedExpense);

  let monthsToGoal = "---";
  let goalDesc = "Klikləyərək arzu təyin edin";
  
  if (goal?.name && goal?.price > 0) {
    if (potentialSavings > 0) {
      monthsToGoal = `${(goal.price / potentialSavings).toFixed(1)} Ay`;
      goalDesc = `Ayda ${fmt(potentialSavings)} yığmaqla`;
    } else {
      monthsToGoal = "İnşallah";
      goalDesc = "Xərcləri azaltsan, hədəfə çatarsan";
    }
  }

  return [
    { id: "daily", label: "Gündəlik Azadlıq", value: fmt(dailySafe), type: "daily", color: dailySafe > 20 ? "#10b981" : "#f59e0b", desc: "Bu gün üçün limitin" },
    { id: "projection", label: "Ay Sonu Proqnoz", value: fmt(projectedExpense), type: "projection", color: projectedExpense > estMonthlyIncome ? "#ef4444" : "#ec4899", desc: "Təxmini ümumi xərc" },
    { id: "savings", label: "Qənaət Gücün", value: fmt(potentialSavings), type: "savings", color: "#8b5cf6", desc: "Ay sonu sərbəst qalıq" },
    { id: "goal", label: goal?.name ? `Hədəf: ${goal.name}` : "Hədəfini Yaz", value: monthsToGoal, type: "goal", color: "#f97316", desc: goalDesc, isGoal: true },
  ];
};