
 
const BASE = 'http://localhost:8000'
 
export const getToken   = ()  => localStorage.getItem('token')
export const setToken   = (t) => localStorage.setItem('token', t)
export const clearToken = ()  => localStorage.removeItem('token')
 
const h = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`,
})
 
const handle = async (res) => {
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const msg = Array.isArray(data?.detail)
      ? data.detail.map(e => e.msg).join(', ')
      : data?.detail || 'Something went wrong'
    throw new Error(msg)
  }
  return data
}
 
// Auth — { firstName, lastName, email, password }
export const apiRegister = (firstName, lastName, email, password) =>
  fetch(`${BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ firstName, lastName, email, password }),
  }).then(handle)
 
export const apiLogin = (email, password) =>
  fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then(handle)
 
// Profile
export const apiGetProfile    = ()     => fetch(`${BASE}/profile`, { headers: h() }).then(handle)
export const apiUpdateProfile = (data) => fetch(`${BASE}/profile`, { method: 'PUT', headers: h(), body: JSON.stringify(data) }).then(handle)
 
// Categories
export const apiGetCategories = () => fetch(`${BASE}/categories`, { headers: h() }).then(handle)
 
// Transactions
export const apiGetTxs   = ()     => fetch(`${BASE}/transactions`,       { headers: h() }).then(handle)
export const apiAddTx    = (data) => fetch(`${BASE}/transactions`,       { method: 'POST',   headers: h(), body: JSON.stringify(data) }).then(handle)
export const apiDeleteTx = (id)   => fetch(`${BASE}/transactions/${id}`, { method: 'DELETE', headers: h() }).then(handle)
 
// Stats
export const apiGetStats = () => fetch(`${BASE}/transactions/stats`, { headers: h() }).then(handle)
 
// Cards
export const apiGetCards   = ()     => fetch(`${BASE}/cards`,       { headers: h() }).then(handle)
export const apiAddCard    = (data) => fetch(`${BASE}/cards`,       { method: 'POST',   headers: h(), body: JSON.stringify(data) }).then(handle)
export const apiDeleteCard = (id)   => fetch(`${BASE}/cards/${id}`, { method: 'DELETE', headers: h() }).then(handle)




//-----------------------------------------------------
