
// AuthPage.jsx
import { GiReceiveMoney } from "react-icons/gi"
import { GrMoney } from "react-icons/gr"
import { IoStatsChart } from "react-icons/io5"
import { FaCreditCard } from "react-icons/fa"
import { IoAnalyticsSharp } from "react-icons/io5"
import { SlSpeedometer } from "react-icons/sl"

import { GoEyeClosed, GoEye } from "react-icons/go"
import { MdAlternateEmail } from "react-icons/md"
import { RiLockPasswordLine } from "react-icons/ri"
import { BiSolidError } from "react-icons/bi"

import { useState } from 'react'
import { apiLogin, apiRegister } from '../data/api'

export default function AuthPage({ onAuth }) {
  const [mode, setMode]         = useState('login')
  const [form, setForm]         = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '' })
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [showPass, setShowPass] = useState(false)

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setError('') }

  const handleSubmit = async () => {
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return }
    if (mode === 'register') {
      if (!form.firstName || !form.lastName) { setError('Please enter your full name.'); return }
      if (form.password.length < 6)          { setError('Password must be at least 6 characters.'); return }
      if (form.password !== form.confirm)    { setError('Passwords do not match.'); return }
    }
    setLoading(true)
    try {
      const data = mode === 'login'
        ? await apiLogin(form.email, form.password)
        : await apiRegister(form.firstName, form.lastName, form.email, form.password)
      onAuth(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const isLogin = mode === 'login'

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 font-sans"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1600&q=85')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* bg perde */}
      <div className="fixed inset-0" style={{ background: 'rgba(0,0,0,0.6)' }} />

      {/* SOL PANEL */}
      <div
        className="hidden md:flex fixed left-0 top-0 h-full w-[520px] flex-col justify-center p-12 z-10"
        style={{
          background: 'rgba(8,8,8,0.01)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(28px)',
          borderRight: '1px solid rgba(255,255,255,0.05)'
        }}
      >
        <div className="mb-10 pt-2 flex flex-col items-center text-center">
  
        {/* Logo */}
            <GiReceiveMoney className="text-7xl text-green-500/50 " />

            
            <div className="flex flex-col items-center">
              <p className="text-5xl font-extrabold bg-gradient-to-r from-green-400/50 via-green-500/50 to-green-400/50 bg-clip-text text-transparent">
                PBS
              </p>
              
              <span className="text-[10px] font-extrabold bg-gradient-to-r from-green-400/50 via-green-500/50 to-green-400/50 bg-clip-text text-transparent uppercase tracking-wider mt-1">
                Poor But Smart
              </span>
            </div>

            <hr />

            {/* content üçün yer */}
            <div className="mt-6 max-w-xs flex flex-col gap-5 text-left">

            <div>
              <p className="text-sm text-gray-200 font-semibold"><GrMoney className="inline text-yellow-600 text-xl mr-1"/> PBS — Pulunu ağıllı idarə et</p>
              <p className="text-xs text-gray-400 leading-relaxed">
                PBS (Poor But Smart) — gəlir və xərclərini sadə, aydın və effektiv şəkildə izləməyin ən rahat yolu.
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-200 font-semibold"><IoStatsChart className="inline text-green-600 text-xl mr-1"/> Pulun hara gedir?</p>
              <p className="text-xs text-gray-400 leading-relaxed">
                Hər əməliyyatı qeyd et və ay sonunda xərclərinin tam mənzərəsini gör.
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-200 font-semibold"><FaCreditCard className="inline text-blue-600 text-xl mr-2"/>
            Bütün kartlar bir yerdə</p>
              <p className="text-xs text-gray-400 leading-relaxed">
                Fərqli kart və balansları tək paneldən idarə et, nəzarəti itirmə.
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-200 font-semibold"><IoAnalyticsSharp className="inline text-red-600 text-xl mr-1" /> Xərclərini analiz et</p>
              <p className="text-xs text-gray-400 leading-relaxed">
                Xərcləmə vərdişlərini izləyərək lazımsız sahələri asanlıqla müəyyən et.
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-200 font-semibold"><SlSpeedometer className="inline text-white text-xl mr-2"/> Sürətli qeydiyyat</p>
              <p className="text-xs text-gray-400 leading-relaxed">
                Bir neçə kliklə yeni əməliyyat əlavə et və vaxt itirmədən davam et.
              </p>
            </div>

            </div>
          </div>
      </div>

{/* ------------------------------------------------------------------------------------------------------- */}
      
      <div
        className="relative rounded-2xl p-12 lg:left-60 w-full md:w-[560px] flex-shrink-0"
        style={{ background: 'rgba(8,8,8,0.01)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(28px)', border: '1px solid rgba(255,255,255,0.02)', animation: 'fadeUp .4s ease both' }}
      >
        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-3xl font-bold text-white">
          {isLogin ? 'Xoş gəlmisiniz' : 'Hesab yaradın'}
          </h1>
          <p className="text-gray-400 text-sm mt-1">
          {isLogin ? 'Hesabınıza daxil olun.' : 'Maliyyənizi bu gün izləməyə başlayın.'}
          </p>
        </div>

        <div className="flex flex-col gap-5 ">

          {!isLogin && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-300 font-medium mb-1.5">Ad</label>
                <input value={form.firstName} onChange={e => set('firstName', e.target.value)} placeholder="Adınız"
                  className="w-full bg-transparent border-b rounded-lg border-gray-600 py-2 px-4 text-sm text-white outline-none focus:border-white transition placeholder-gray-600" />
              </div>
              <div>
                <label className="block text-sm text-gray-300 font-medium mb-1.5">Soyad</label>
                <input value={form.lastName} onChange={e => set('lastName', e.target.value)} placeholder="Soyadınız"
                  className="w-full bg-transparent border-b rounded-lg border-gray-600 py-2 px-4 text-sm text-white outline-none focus:border-white transition placeholder-gray-600" />
              </div>
            </div>
          )}

          <div>
                <label className="block text-sm text-gray-300 font-medium mb-1.5">E-mail</label>
                <div className="relative">
    
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-600 text-sm">
                  <MdAlternateEmail className="text-green-600/50 text-xl" />
                </span>

                <input
                  type="email"
                  value={form.email}
                  onChange={e => set('email', e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                  placeholder="E-mail daxil edin"
                  className="w-full bg-transparent border-b rounded-lg border-gray-600 py-2 pl-9 text-sm text-white outline-none focus:border-white transition placeholder-gray-600"
                />
              </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 font-medium mb-1.5">Şifrə</label>
            <div className="relative">
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-600">
                <RiLockPasswordLine className="text-green-600/50 text-xl" />
              </span>
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={e => set('password', e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                placeholder="••••••••"
                className="w-full bg-transparent border-b rounded-lg border-gray-600 py-2 pl-9 pr-8 text-sm text-white outline-none focus:border-white transition placeholder-gray-600"
              />

              <button
                onClick={() => setShowPass(v => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 font-bold text-green-600/50 text-xl bg-transparent border-none cursor-pointer "
              >
                {showPass ? <GoEye /> : <GoEyeClosed />}
              </button>
            </div>
          </div>

          {isLogin && (
            <div className="flex items-center justify-between -mt-1">
              <label className="flex items-center gap-2 text-xs text-gray-400 cursor-pointer select-none">
                <input type="checkbox" className="accent-green-500 w-3.5 h-3.5" />
                Məni xatırla
              </label>
              <button className="text-xs text-gray-400 hover:text-white transition bg-transparent border-none cursor-pointer">
              Şifrənizi unutmusunuz?
              </button>
            </div>
          )}

          {!isLogin && (
            <div>
                  <label className="block text-sm text-gray-300 font-medium mb-1.5">Şifrə təsdiqi</label>
                  <div className="relative">
                  
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-600">
                      <RiLockPasswordLine className="text-green-600/50 text-xl" />
                    </span>

                    <input
                      type={showPass ? 'text' : 'password'}
                      value={form.confirm}
                      onChange={e => set('confirm', e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                      placeholder="••••••••"
                      className="w-full bg-transparent border-b rounded-lg border-gray-600 py-2 pl-9 text-sm text-white outline-none focus:border-white transition placeholder-gray-600"
                    />
                  </div>
            </div>
          )}

          {error && (
            <div className="px-3 py-2.5 bg-red-500/10 border border-red-500/20 rounded-xl">
              <span className="text-red-400 text-xs flex gap-2 items-start">
                <BiSolidError className="text-red-500 text-base mt-0.5 shrink-0" /> {error}
              </span>
            </div>
          )}

          <button onClick={handleSubmit} disabled={loading}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white border-none cursor-pointer active:scale-95 transition-all mt-1 disabled:opacity-60 bg-green-600/50 "
            style={{border: '1px solid rgba(255,255,255,0.1)' }}
          >
            {loading
              ? <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full inline-block" style={{ animation: 'spin .7s linear infinite' }} />
                  {isLogin ? 'Daxil olunur...' : 'Hesab yaradılır...'}
                </span>
              : isLogin ? 'Daxil olun' : 'Hesab yaradın'
            }
          </button>
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          {isLogin ? "Hesabınız yoxdur? " : 'Artıq hesabınız var? '}
          <button onClick={() => { setMode(isLogin ? 'register' : 'login'); setError('') }}
            className="text-white hover:text-green-400 font-semibold bg-transparent border-none cursor-pointer transition">
            {isLogin ? 'Hesab yaradın' : 'Daxil ol'}
          </button>
        </p>
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
        @keyframes spin   { to { transform:rotate(360deg) } }
      `}</style>
    </div>
  )
}