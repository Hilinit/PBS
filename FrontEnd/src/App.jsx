// App.jsx
 
import { useState, useEffect, useCallback } from 'react'
import AuthPage from './pages/AuthPage'
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
// import AddTransaction      from './pages/AddTransaction'
import AddTransactionModal from './components/Addtransactionmodal'
import Profile             from './pages/Profile'
import { DEFAULT_PROFILE } from './data/constants'
import {
  getToken, setToken, clearToken,
  apiGetTxs, apiAddTx, apiDeleteTx, apiGetStats,
  apiGetCards, apiAddCard, apiDeleteCard,
  apiGetProfile, apiUpdateProfile,
} from './data/api'
 
export default function App() {
  const [authed, setAuthed] = useState(!!getToken())
  const [profile, setProfile] = useState(DEFAULT_PROFILE)
  const [tab, setTab] = useState('dashboard')
  const [modalOpen, setModalOpen] = useState(false)
  const [transactions, setTxs] = useState([])
  const [cards, setCards] = useState([])
  const [stats, setStats] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 })
  const [loading, setLoading] = useState(false)
 
  const handleLogout = useCallback(() => {
    clearToken()
    setAuthed(false)
    setTab('dashboard')
    setTxs([]); setCards([])
    setStats({ totalIncome: 0, totalExpense: 0, balance: 0 })
    setProfile(DEFAULT_PROFILE)
    setModalOpen(false)
  }, [])
 
  useEffect(() => {
    if (!authed) return
    const load = async () => {
      setLoading(true)
      try {
        const [prof, txs, cds, st] = await Promise.all([
          apiGetProfile(),
          apiGetTxs(),
          apiGetCards(),
          apiGetStats(),
        ])

        // Bütün profil məlumatlarını yüklə — refresh-də saxlanır
        setProfile({
          firstName:  prof.firstName  || '',
          lastName:   prof.lastName   || '',
          email:      prof.email      || '',
          profession: prof.profession || '',
          avatar:     prof.avatar     || null,
        })
        setTxs(txs); setCards(cds); setStats(st)
      } catch { handleLogout() }
      finally { setLoading(false) }
    }
    load()
  }, [authed, handleLogout])
 
  const handleAuth = ({ token, user }) => {
    setToken(token)
    setProfile({
      firstName:  user.firstName  || '',
      lastName:   user.lastName   || '',
      email:      user.email      || '',
      profession: user.profession || '',
      avatar:     user.avatar     || null,
    })
    setAuthed(true)
  }
 
  const refreshStats = () => apiGetStats().then(setStats).catch(() => {})
 
  const addTx = async (tx) => {
    const saved = await apiAddTx(tx)
    setTxs(p => [saved, ...p])
    refreshStats()
  }
 
  const deleteTx = async (id) => {
    await apiDeleteTx(id)
    setTxs(p => p.filter(t => t.id !== id))
    refreshStats()
  }
 
  const addCard = async (card) => {
    const saved = await apiAddCard(card)
    setCards(p => [...p, saved])
  }
 
  const deleteCard = async (id) => {
    await apiDeleteCard(id)
    setCards(p => p.filter(c => c.id !== id))
  }
 
  // Bütün profil məlumatlarını backend-ə göndər və yenilənmiş məlumatları saxlayan hissə
  const saveProfile = async (data) => {
    const updated = await apiUpdateProfile({
      firstName:  data.firstName,
      lastName:   data.lastName,
      email:      data.email,
      profession: data.profession,
      avatar:     data.avatar,
    })
    setProfile({
      firstName:  updated.firstName  || '',
      lastName:   updated.lastName   || '',
      email:      updated.email      || '',
      profession: updated.profession || '',
      avatar:     updated.avatar     || null,
    })
  }
 
  const handleNavTab    = (t) => setTab(t)
  const handleMobileTab = (t) => { if (t === 'add') { setModalOpen(true); return } setTab(t) }
  const handleDashTab   = (t) => { if (t === 'add') { setModalOpen(true); return } setTab(t) }
 
  if (!authed) return <AuthPage onAuth={handleAuth} />
 
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0a' }}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-green-800 border-t-green-400 rounded-full"
          style={{ animation: 'spin .7s linear infinite' }} />
        <p className="text-gray-500 text-sm">Loading...</p>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
 
  const renderPage = () => {
    switch (tab) {
      case 'dashboard':    
          return <Dashboard transactions={transactions} stats={stats} onDelete={deleteTx} setTab={handleDashTab} profile={profile} />
      case 'transactions': 
          return <Transactions transactions={transactions} stats={stats} onDelete={deleteTx} />
      // case 'add':          
          // return <AddTransaction onAdd={addTx} />
      case 'profile':      
          return <Profile profile={profile} onSaveProfile={saveProfile} cards={cards} onAddCard={addCard} onDeleteCard={deleteCard} onLogout={handleLogout} />
      default:             
          return null
    }
  }
 
  return (
    <div className=" font-sans flex relative"
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1600&q=85')`,
    backgroundSize: 'cover',
    
  }}
>
  {/* Blur layer */}
  <div 
    className="fixed inset-0 z-0"
    style={{ 
      background: 'rgba(0,0,0,0.5)', 
      backdropFilter: 'blur(3px)' 
    }} 
  />

  {/* Content */}
  <div className="relative z-10 flex w-full">
    <Sidebar tab={tab} setTab={handleNavTab} profile={profile} />

    <main className="flex-1 min-w-0 p-4 md:p-8 pb-24 md:pb-8 overflow-y-auto">
      <div className="max-w-[1150px] mx-auto">{renderPage()}</div>
    </main>

    <MobileNav tab={tab} setTab={handleMobileTab} />
    <AddTransactionModal 
      isOpen={modalOpen} 
      onClose={() => setModalOpen(false)} 
      onAdd={addTx} 
    />
  </div>
</div>
  )
}