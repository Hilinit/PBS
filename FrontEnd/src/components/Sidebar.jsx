// ─────────────────────────────────────────────────────────────────
//  Sidebar.jsx
// ─────────────────────────────────────────────────────────────────
import { GiReceiveMoney } from "react-icons/gi";
import { NAV_ITEMS } from '../data/constants'
 
const ACTIVE_STYLE = {
  background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.5))',
}
export default function Sidebar({ tab, setTab, profile }) {
  const initials = [profile.firstName, profile.lastName]
    .map(s => s?.[0] ?? '')
    .join('')
    .toUpperCase()

  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col bg-gray-900/80 backdrop-blur-md border-r border-white/5 h-screen sticky top-0 p-5 shadow-sm">
 
      {/* Logo */}
      <div role="alert" className="mb-8 px-2 pt-1 flex items-center">
        <GiReceiveMoney  className="text-5xl text-green-500/50 mb-3" />

          <div className="flex flex-col ">
            <p className="text-4xl font-extrabold bg-gradient-to-r from-green-400/50 via-green-500/50 to-green-400/50 bg-clip-text text-transparent">
              PBS
            </p>
            
            <span  className="text-[8px] font-extrabold bg-gradient-to-r from-green-400/50 via-green-500/50 to-green-400/50 bg-clip-text text-transparent uppercase tracking-wider">
              Poor But Smart
            </span>
          </div>
          
      </div>

      {/* Naviqasiya */}
      <nav className="flex flex-col gap-1 flex-1">
      {NAV_ITEMS.map(item => {
          const isActive = tab === item.id;
          const Icon = item.icon; 

          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold cursor-pointer border-none transition-all text-left w-full
                ${isActive
                  ? 'text-white shadow-md shadow-black/40'
                  : 'bg-transparent text-gray-500 hover:bg-gray-800 hover:text-green-400'
                }`}
              style={isActive ? ACTIVE_STYLE : {}} >
              <span className="text-base w-5 text-center">
                <Icon size={22} />
              </span>

              {item.label}
            </button>
          );
        })} 
      </nav>
 
      {/* Profil kartı */}
      <button
        onClick={() => setTab('profile')}
        className="flex items-center gap-3 px-3 py-3 bg-gray-800/60 hover:bg-gray-800 rounded-2xl transition-colors cursor-pointer border-none text-left w-full mt-2" >

        {profile.avatar
          ? <img src={profile.avatar.startsWith("http")
                  ? profile.avatar
                  : `http://localhost:8000${profile.avatar}`
                } alt="avatar" className="w-9 h-9 rounded-full object-cover shrink-0" />
          : (
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {initials || '?'}
            </div>
          )
        }

        <div className="overflow-hidden">
          <p className="text-sm font-bold text-gray-200 truncate">
            {profile.firstName} {profile.lastName}
          </p>
          <p className="text-xs text-gray-500 truncate">{profile.profession || 'Personal'}</p>
        </div>
      </button>
    </aside>
  )
}



