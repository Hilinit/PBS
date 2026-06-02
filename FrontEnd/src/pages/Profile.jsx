// ─────────────────────────────────────────────────────────────────
//  Profile.jsx
// ─────────────────────────────────────────────────────────────────
import { FaCameraRotate } from "react-icons/fa6";
import { SiMaildotru } from "react-icons/si";
import { useState, useRef } from 'react'
import { maskCard } from '../data/helpers'
 
const EMPTY_CARD = { label: '', number: '', holder: '', expiry: '' }
 
export default function Profile({ profile, onSaveProfile, cards, onAddCard, onDeleteCard, onLogout }) {
  const [editing, setEditing]             = useState(false)
  const [form, setForm]                   = useState({ ...profile })
  const [showCardForm, setShowCardForm]   = useState(false)
  const [cardForm, setCardForm]           = useState(EMPTY_CARD)
  const [confirmLogout, setConfirmLogout] = useState(false)
  const fileRef = useRef(null)
 
  const handleField  = (key, val) => setForm(f => ({ ...f, [key]: val }))

  //------------------------------------------------------------------
  const handleAvatar = (e) => {
    const selected = e.target.files[0]
    if (!selected) return
  
    setFile(selected)

    const preview = URL.createObjectURL(selected)
    setForm(f => ({ ...f, avatar: preview }))
  }

  const [file, setFile] = useState(null)
  
  const handleSave = async () => {
    try {
      let avatarUrl = form.avatar

      if (file) {
        const formData = new FormData()
        formData.append("file", file)
  
        const res = await fetch("http://localhost:8000/upload-avatar/1", {
          method: "POST",
          body: formData
        })
  
        const data = await res.json()
        avatarUrl = data.avatar_url
      }
  
      const updated = {
        ...form,
        avatar: avatarUrl
      }
  
      await onSaveProfile(updated)
      setEditing(false)
      setFile(null)
  
    } catch (err) {
      console.error(err)
    }
  }
 

//---------------------------------------------------------------

  const handleAddCard = async () => {
    if (!cardForm.number || !cardForm.holder || !cardForm.expiry) return
    try {
      await onAddCard({
        cardNumber: cardForm.number,
        cardHolder: cardForm.holder,
        expiryDate: cardForm.expiry,
        bankName:   cardForm.label,
        color:      cardForm.color, 
      })
      setCardForm(EMPTY_CARD)
      setShowCardForm(false)
    } catch (err) {
      console.error(err)
    }
  }
 
  const initials = [form.firstName, form.lastName].map(s => s?.[0] ?? '').join('').toUpperCase()
 
  return (
    <div className="flex flex-col gap-6 max-w-2xl">
 
      <div>
        <h1 className="text-2xl font-extrabold text-gray-100">Profil</h1>
        <p className="text-sm text-gray-500 mt-0.5">Şəxsi Məlumatlarınzı İdarə edin</p>
      </div>
 
      {/* Profil kartı */}
      <div className="bg-gray-900/70 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-white/5">
        <div className="flex items-start gap-5">
 
{/*----------------------------------------------------------------------------------------------*/}
          {/* AVATAR */}
        <div className="relative shrink-0">
          <div
            className={`w-20 h-20 rounded-2xl overflow-hidden ${editing ? 'cursor-pointer' : ''}`}
            onClick={() => editing && fileRef.current?.click()}
          >
            {form.avatar ? (
              <img
              src={
                form.avatar?.startsWith("http") || form.avatar?.startsWith("blob")
                  ? form.avatar
                  : `http://localhost:8000${form.avatar}`
              }
                className="w-full h-full object-cover"
                alt="avatar"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white font-extrabold text-2xl">
                {initials || '?'}
              </div>
            )}
          </div>

          {editing && (
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center"
            >
              <FaCameraRotate className="text-green-300" />
            </button>
          )}

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatar}
          />
        </div>
{/*--------------------------------------------------------------------------------------------------------------------------------------*/}
 
          {/* Form */}
          <div className="flex-1">
            {editing ? (
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 font-medium block mb-1">Ad</label>
                    <input value={form.firstName || ''} onChange={e => handleField('firstName', e.target.value)}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-100 outline-none focus:border-green-500 transition" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 font-medium block mb-1">Soyad</label>
                    <input value={form.lastName || ''} onChange={e => handleField('lastName', e.target.value)}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-100 outline-none focus:border-green-500 transition" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium block mb-1">Məslək</label>
                  <input value={form.profession || ''} onChange={e => handleField('profession', e.target.value)}
                    placeholder="e.g. Software Engineer"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-100 outline-none focus:border-green-500 transition" />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium block mb-1">Email</label>
                  <input value={form.email || ''} onChange={e => handleField('email', e.target.value)} type="email"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-100 outline-none focus:border-green-500 transition" />
                </div>
                
                <div className="flex gap-2 mt-1">
                  <button onClick={handleSave}
                    className="px-5 py-2 rounded-xl text-sm font-bold text-white border-none cursor-pointer active:scale-95 transition-all shadow-md shadow-black/40"
                    style={{ background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.5))' }}>
                    Yadda Saxla
                  </button>
                  <button onClick={() => { setForm({ ...profile }); setEditing(false) }}
                    className="px-5 py-2 rounded-xl text-sm font-semibold text-gray-400 bg-gray-800 hover:bg-gray-700 border-none cursor-pointer transition">
                    Ləğv et
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h2 className="text-xl font-extrabold text-gray-100">{form.firstName} {form.lastName}</h2>
                <p className="text-sm text-green-400 font-medium mt-0.5">{form.profession || 'Enter your profession'}</p>
                <div className="flex flex-col gap-1 mt-3 text-sm text-gray-400">
                  <p>{form.email || '—'}</p>
    
                </div>
                <button onClick={() => setEditing(true)}
                  className="mt-4 px-4 py-2 rounded-xl text-xs font-bold text-green-400 bg-green-900/30 hover:bg-green-900/50 border-none cursor-pointer transition">
                   Edit Profil
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
 
      {/* Bank Kartlar */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-100">Kartlarım</h2>
          <button onClick={() => setShowCardForm(v => !v)}
            className="text-xs font-bold text-green-400 hover:text-green-300 bg-transparent border-none cursor-pointer">
            {showCardForm ? 'Ləğv et' : 'Yeni Kart Əlavə et'}
          </button>
        </div>
 
        {showCardForm && (
          <div className="bg-gray-900/70 rounded-3xl p-5 mb-4 shadow-sm border border-white/5 flex flex-col gap-3">
            <p className="font-semibold text-gray-200 text-sm">Yeni Kart</p>
            <input value={cardForm.label} onChange={e => setCardForm(f => ({ ...f, label: e.target.value }))}
              placeholder="Bank name (e.g. ABB Bank)"
              className="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-100 outline-none focus:border-green-500 transition placeholder-gray-600" />
            <input value={cardForm.number} onChange={e => setCardForm(f => ({ ...f, number: e.target.value }))}
              placeholder="Card number (e.g. 4242 4242 4242 4242)" maxLength={16}
              className="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-100 outline-none focus:border-green-500 transition placeholder-gray-600" />
            <div className="grid grid-cols-2 gap-3">
              <input value={cardForm.holder} onChange={e => setCardForm(f => ({ ...f, holder: e.target.value }))}
                placeholder="Card holder name"
                className="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-100 outline-none focus:border-green-500 transition placeholder-gray-600" />
              <input value={cardForm.expiry} onChange={e => setCardForm(f => ({ ...f, expiry: e.target.value }))}
                placeholder="MM/YY" maxLength={5}
                className="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-100 outline-none focus:border-green-500 transition placeholder-gray-600" />
            </div>
           
            <button onClick={handleAddCard}
              className="py-2.5 rounded-xl text-sm font-bold text-white border-none cursor-pointer transition shadow-md shadow-black/40"
              style={{ background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.5))' }}>
              Əlavə Et
            </button>
          </div>
        )}
 
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map(card => (
            <div key={card.id} className="relative group">
              <div className={` rounded-3xl p-5 text-white shadow-lg relative overflow-hidden`} style={{ background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.5), rgba(22, 163, 74, 0.5), rgba(20, 83, 45, 0.7))' }}>
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
            
                <p className="text-xs text-white/70 mb-4 font-medium">{card.bankName || card.label || 'Card'}</p>
          
                <p className="text-lg font-bold tracking-widest mb-4">{maskCard(card.cardNumber || card.number || '')}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-white/60">Kart Sahibi</p>
               
                    <p className="text-sm font-semibold">{card.cardHolder || card.holder}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/60">Expires</p>
            
                    <p className="text-sm font-semibold">{card.expiryDate || card.expiry}</p>
                  </div>
                </div>
              </div>
              <button onClick={() => onDeleteCard(card.id)}
                className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/40 text-white text-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer border-none hover:bg-red-500"
                title="Remove card">✕</button>
            </div>
          ))}
        </div>
 
        {cards.length === 0 && !showCardForm && (
          <p className="text-center text-gray-600 text-sm py-6">Hələ ki, Kart Əlavə Olunmaylıb</p>
        )}
      </div>
 
      {/* Log Out */}
      <div className="bg-gray-900/70 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-white/5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-gray-100 text-sm">Hesabdan Çıxış</p>
            <p className="text-xs text-gray-500 mt-0.5">Login Səhifəsinə Qayıdacaqsınız</p>
          </div>
          {confirmLogout ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">Əminsiniz mi?</span>
              <button onClick={onLogout}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-500 hover:bg-red-600 border-none cursor-pointer transition active:scale-95">
                Bəli
              </button>
              <button onClick={() => setConfirmLogout(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 bg-gray-800 hover:bg-gray-700 border-none cursor-pointer transition">
                Ləğv et
              </button>
            </div>
          ) : (
            <button onClick={() => setConfirmLogout(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-red-400 bg-red-500/10 hover:bg-red-500/20 border-none cursor-pointer transition active:scale-95">
              Hesabdan çıxın
            </button>
          )}
        </div>
      </div>
    </div>
  )
}