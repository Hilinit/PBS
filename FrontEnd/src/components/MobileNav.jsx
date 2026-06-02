// ─────────────────────────────────────────────────────────────────
//  MobileNav.jsx
// ─────────────────────────────────────────────────────────────────
 
import { MOBILE_NAV_ITEMS } from '../data/constants'
 
export default function MobileNav({ tab, setTab }) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-900/90 backdrop-blur-md border-t border-white/5 flex justify-around items-center px-2 py-2 z-50 shadow-lg">
      {MOBILE_NAV_ITEMS.map(item => {
        const isActive = tab === item.id
        const Icon = item.icon; 
        return (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl cursor-pointer border-none transition-all
              ${isActive ? 'bg-green-900/40' : 'bg-transparent'}`} >
            <span className={`text-lg leading-none ${isActive ? 'text-green-400' : 'text-gray-600'}`}>
            <Icon size={18} />
            </span>
            <span className={`text-[10px] font-semibold ${isActive ? 'text-green-400' : 'text-gray-600'}`}>
              {item.label.split(' ')[0]}
            </span>
          </button>
        )
      })}
    </nav>
  )
}