'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useSupabase } from '@/components/SupabaseProvider'

type Mode = 'login' | 'register' | 'forgot' | 'profile' | 'orders' | 'addresses'

interface Address {
  id: string
  label: string
  full_name: string
  phone: string
  line1: string
  line2: string | null
  city: string
  district: string | null
  state: string
  pincode: string
  country: string
  is_default: boolean
}

interface Order {
  id: number
  order_number: string
  total: number
  status: string
  payment_status: string
  payment_method: string
  created_at: string
  items: { product_name: string; product_image: string | null; qty: number; unit_price: number; line_total: number }[]
}

export default function CustomerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const supabase = useSupabase()
  const db = supabase as any
  const configured = !!process.env.NEXT_PUBLIC_SUPABASE_URL
  const [mode, setMode] = useState<Mode>('login')
  const [profile, setProfile] = useState<{ name: string; email: string; phone: string } | null>(null)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!open) return
    setMode('login')
    setError('')
    setSuccess('')
    setLoading(false)
    loadSession()
  }, [open])

  async function loadSession() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) { setProfile(null); return }
    const db = supabase as any
    const { data } = await db.from('profiles').select('*').eq('id', session.user.id).single()
    if (data) {
      setProfile({ name: data.name, email: data.email, phone: data.phone || '' })
      const [{ data: addrs }, { data: ords }] = await Promise.all([
        db.from('addresses').select('*').eq('user_id', session.user.id).order('is_default', { ascending: false }),
        db.from('orders').select('*, order_items(*)').eq('user_id', session.user.id).order('created_at', { ascending: false }),
      ])
      setAddresses(addrs || [])
      setOrders((ords || []).map((o: any) => ({ ...o, items: o.order_items || [] })))
      setMode('profile')
    }
  }

  async function handleRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(''); setSuccess(''); setLoading(true)
    const fd = new FormData(e.currentTarget)
    const name = fd.get('name') as string
    const email = fd.get('email') as string
    const phone = fd.get('phone') as string
    const password = fd.get('password') as string
    if (!name || !email || !password) { setError('Name, email and password are required.'); setLoading(false); return }
    const { error } = await supabase.auth.signUp({ email, password, options: { data: { name, phone } } })
    if (error) { setError(error.message); setLoading(false); return }
    setSuccess('Registration successful! Please check your email to verify your account.')
    setMode('login')
    setLoading(false)
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(''); setLoading(true)
    const fd = new FormData(e.currentTarget)
    const email = fd.get('email') as string
    const password = fd.get('password') as string
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); setLoading(false); return }
    await loadSession()
    setLoading(false)
  }

  async function handleForgot(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(''); setLoading(true)
    const fd = new FormData(e.currentTarget)
    const email = fd.get('email') as string
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: typeof window !== 'undefined' ? window.location.origin + '/auth/update-password' : '' })
    if (error) { setError(error.message); setLoading(false); return }
    setSuccess('Password reset link sent. Check your email.')
    setMode('login')
    setLoading(false)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    setProfile(null)
    setOrders([])
    setAddresses([])
    setMode('login')
  }

  async function handleAddAddress(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) return
    const addr = {
      user_id: session.user.id,
      label: (fd.get('label') as string) || 'Address',
      full_name: fd.get('full_name') as string,
      phone: fd.get('phone') as string,
      line1: fd.get('line1') as string,
      line2: fd.get('line2') as string || null,
      city: fd.get('city') as string,
      district: fd.get('district') as string || null,
      state: fd.get('state') as string,
      pincode: fd.get('pincode') as string,
      country: fd.get('country') as string || 'India',
    }
    const { error } = await supabase.from('addresses').insert(addr)
    if (error) { setError(error.message); return }
    setSuccess('Address added.')
    e.currentTarget.reset()
    await loadSession()
  }

  async function handleDeleteAddress(id: string) {
    const { error } = await supabase.from('addresses').delete().eq('id', id)
    if (error) { setError(error.message); return }
    setAddresses(prev => prev.filter(a => a.id !== id))
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="mt-[5vh] w-full max-w-md bg-white rounded-[12px] shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            {mode === 'login' && 'Welcome back'}
            {mode === 'register' && 'Create account'}
            {mode === 'forgot' && 'Reset password'}
            {mode === 'profile' && 'My Profile'}
            {mode === 'orders' && 'My Orders'}
            {mode === 'addresses' && 'My Addresses'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-900 p-1"><span aria-hidden>✕</span></button>
        </div>

        <div className="px-6 py-5">
          {error && <p className="mb-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</p>}
          {success && <p className="mb-3 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl px-4 py-3">{success}</p>}

          {mode === 'login' && !profile && (
            <form onSubmit={handleLogin} className="space-y-3">
              <input name="email" type="email" required placeholder="Email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <input name="password" type="password" required placeholder="Password" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <button disabled={loading} className="w-full bg-black text-white border-0 rounded-[12px] py-3 font-semibold text-sm hover:bg-black/80 disabled:opacity-60">{loading ? 'Signing in…' : 'Sign in'}</button>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <button type="button" onClick={() => setMode('forgot')} className="underline">Forgot password?</button>
                <button type="button" onClick={() => setMode('register')} className="underline">Create account</button>
              </div>
            </form>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3">
              <input name="name" required placeholder="Full name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <input name="email" type="email" required placeholder="Email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <input name="phone" type="tel" placeholder="Mobile number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <input name="password" type="password" required placeholder="Password (min 8 characters)" minLength={8} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <button disabled={loading} className="w-full bg-black text-white border-0 rounded-[12px] py-3 font-semibold text-sm hover:bg-black/80 disabled:opacity-60">{loading ? 'Creating account…' : 'Create account'}</button>
              <button type="button" onClick={() => setMode('login')} className="w-full text-xs text-gray-500 underline">Already have an account? Sign in</button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-3">
              <p className="text-sm text-gray-600">Enter your registered email and we will send you a password reset link.</p>
              <input name="email" type="email" required placeholder="Email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <button disabled={loading} className="w-full bg-black text-white border-0 rounded-[12px] py-3 font-semibold text-sm hover:bg-black/80 disabled:opacity-60">{loading ? 'Sending…' : 'Send reset link'}</button>
              <button type="button" onClick={() => setMode('login')} className="w-full text-xs text-gray-500 underline">Back to sign in</button>
            </form>
          )}

          {mode === 'profile' && profile && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-lg font-semibold">{profile.name[0]?.toUpperCase()}</div>
                <div><p className="font-medium">{profile.name}</p><p className="text-xs text-gray-500">{profile.email}</p></div>
              </div>
              {profile.phone && <p className="text-sm text-gray-600">Mobile: {profile.phone}</p>}
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setMode('orders')} className="px-4 py-2 border border-gray-200 rounded-full text-sm font-medium hover:bg-gray-50">My Orders</button>
                <button onClick={() => setMode('addresses')} className="px-4 py-2 border border-gray-200 rounded-full text-sm font-medium hover:bg-gray-50">Addresses</button>
                <button onClick={handleLogout} className="px-4 py-2 border border-red-200 text-red-600 rounded-full text-sm font-medium hover:bg-red-50">Sign out</button>
              </div>
            </div>
          )}

          {mode === 'orders' && (
            <div className="space-y-3">
              {orders.length === 0 ? <p className="text-sm text-gray-500">No orders yet.</p> : orders.map(o => (
                <div key={o.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-500">{o.order_number}</span>
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100">{o.status}</span>
                  </div>
                  <div className="space-y-2">
                    {(o.items || []).map((it, i) => (
                      <div key={i} className="flex gap-3">
                        {it.product_image && <img src={it.product_image} alt="" className="w-10 h-10 rounded bg-gray-50 object-contain" />}
                        <div className="flex-1">
                          <p className="text-sm font-medium line-clamp-1">{it.product_name}</p>
                          <p className="text-xs text-gray-500">Qty: {it.qty} × ₹{it.unit_price} = ₹{it.line_total}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-50 flex justify-between text-sm">
                    <span>Total</span><span className="font-semibold">₹{o.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
              <button onClick={() => setMode('profile')} className="w-full text-xs text-gray-500 underline">Back to profile</button>
            </div>
          )}

          {mode === 'addresses' && (
            <div className="space-y-3">
              {addresses.length === 0 && <p className="text-sm text-gray-500">No saved addresses.</p>}
              {addresses.map(a => (
                <div key={a.id} className="border border-gray-100 rounded-xl p-4">
                  <p className="text-sm font-medium">{a.label}</p>
                  <p className="text-xs text-gray-600">{a.full_name}, {a.phone}</p>
                  <p className="text-xs text-gray-600">{a.line1}{a.line2 ? ', ' + a.line2 : ''}</p>
                  <p className="text-xs text-gray-600">{a.city}, {a.state} - {a.pincode}, {a.country}</p>
                  <button onClick={() => handleDeleteAddress(a.id)} className="text-xs text-red-500 mt-2">Remove</button>
                </div>
              ))}
              <form onSubmit={handleAddAddress} className="space-y-2 border-t border-gray-100 pt-3">
                <h3 className="text-sm font-semibold">Add new address</h3>
                <input name="label" placeholder="Label (Home, Work…)" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                <input name="full_name" required placeholder="Full name" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                <input name="phone" required placeholder="Phone" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                <input name="line1" required placeholder="House / street" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                <input name="line2" placeholder="Area / landmark" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                <div className="grid grid-cols-2 gap-2">
                  <input name="city" required placeholder="City" className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                  <input name="district" placeholder="District" className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                  <input name="state" required placeholder="State" className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                  <input name="pincode" required placeholder="PIN code" className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                </div>
                <input name="country" defaultValue="India" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
                <button disabled={loading} className="w-full bg-black text-white rounded-[12px] py-2.5 text-sm font-semibold disabled:opacity-60">Save address</button>
              </form>
              <button onClick={() => setMode('profile')} className="w-full text-xs text-gray-500 underline">Back to profile</button>
            </div>
          )}

          {!profile && mode !== 'login' && mode !== 'register' && mode !== 'forgot' && (
            <button onClick={() => setMode('login')} className="w-full text-xs text-gray-500 underline">Sign in required</button>
          )}
        </div>
      </div>
    </div>
  )
}
