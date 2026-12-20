'use client'

import { useEffect, useState, FormEvent } from 'react'
import { useSupabase } from '@/components/SupabaseProvider'

type Mode = 'login' | 'register' | 'forgot' | 'profile'
type Address = { id: string; label: string; full_name: string; phone: string; line1: string; line2: string | null; city: string; district: string | null; state: string; pincode: string; country: string }
type Order = { id: string; order_number: string; status: string; payment_status: string; payment_method: string; total: number; created_at: string; items: any[] }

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
    setProfile(null)
    setAddresses([])
    setOrders([])
    setError('')
    setSuccess('')
    if (configured) loadSession()
  }, [open])

  async function loadSession() {
    const { data: { session } } = await db.auth.getSession()
    if (!session?.user) { setProfile(null); return }
    const { data } = await db.from('profiles').select('*').eq('id', session.user.id).single()
    if (data) {
      setProfile({ name: data.name, email: data.email, phone: data.phone || '' })
      const [{ data: addrs }, { data: ords }] = await Promise.all([
        db.from('addresses').select('*').eq('user_id', session.user.id).order('is_default', { ascending: false }),
        db.from('orders').select('*, order_items(*)').eq('user_id', session.user.id).order('created_at', { ascending: false }),
      ])
      setAddresses((addrs || []) as Address[])
      setOrders((ords || []).map((o: any) => ({ ...o, items: o.order_items || [] })) as Order[])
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
    const { error } = await db.auth.signUp({ email, password, options: { data: { name, phone } } })
    if (error) { setError(error.message); setLoading(false); return }
    setSuccess('Registration successful! Please check your email to verify your account.')
    setMode('login')
    setLoading(false)
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(''); setSuccess(''); setLoading(true)
    const fd = new FormData(e.currentTarget)
    const email = fd.get('email') as string
    const password = fd.get('password') as string

    if (!email || !password) {
      setError('Please enter both email and password.')
      setLoading(false)
      return
    }

    const { data, error } = await db.auth.signInWithPassword({ email, password })

    if (error) {
      let errorMessage = error.message
      if (error.message.includes('Invalid login credentials')) {
        errorMessage = 'Invalid email or password. Please try again.'
      } else if (error.message.includes('Email not confirmed')) {
        errorMessage = 'Please verify your email before logging in. Check your inbox for the verification link.'
      } else if (error.message.includes('rate limit')) {
        errorMessage = 'Too many login attempts. Please wait a few minutes and try again.'
      }
      setError(errorMessage)
      setLoading(false)
      return
    }

    if (data.user) {
      await loadSession()
    }
    setLoading(false)
  }

  async function handleForgot(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(''); setLoading(true)
    const fd = new FormData(e.currentTarget)
    const email = fd.get('email') as string
    const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: typeof window !== 'undefined' ? window.location.origin + '/auth/update-password' : '' })
    if (error) { setError(error.message); setLoading(false); return }
    setSuccess('Password reset link sent. Check your email.')
    setMode('login')
    setLoading(false)
  }

  async function handleLogout() {
    await db.auth.signOut()
    setProfile(null)
    setOrders([])
    setAddresses([])
    setMode('login')
  }

  async function handleAddAddress(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const addr = {
      user_id: (await db.auth.getSession()).data.session?.user.id as string,
      label: fd.get('label') as string,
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
    const { error } = await db.from('addresses').insert(addr)
    if (error) { setError(error.message); return }
    setSuccess('Address added.')
    e.currentTarget.reset()
    await loadSession()
  }

  async function handleDeleteAddress(id: string) {
    const { error } = await db.from('addresses').delete().eq('id', id)
    if (error) { setError(error.message); return }
    setAddresses(prev => prev.filter(a => a.id !== id))
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Customer Account</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
          </div>

          {!configured && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-4">
              <p className="text-sm text-yellow-800">Supabase is not configured. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable customer accounts.</p>
            </div>
          )}

          {error && <p className="text-sm text-red-600 mb-2">{error}</p>}
          {success && <p className="text-sm text-green-600 mb-2">{success}</p>}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-3">
              <input name="email" type="email" placeholder="Email" required className="w-full px-4 py-3 border rounded-xl text-sm" />
              <input name="password" type="password" placeholder="Password" required className="w-full px-4 py-3 border rounded-xl text-sm" />
              <button type="submit" disabled={loading} className="w-full bg-gray-900 text-white rounded-full py-3 text-sm font-semibold">{loading ? 'Signing in…' : 'Sign In'}</button>
              <p className="text-xs text-center text-gray-500">
                <button type="button" onClick={() => setMode('forgot')} className="underline">Forgot password?</button>
              </p>
              <p className="text-xs text-center text-gray-500">No account? <button type="button" onClick={() => setMode('register')} className="underline">Register</button></p>
            </form>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3">
              <input name="name" placeholder="Full Name" required className="w-full px-4 py-3 border rounded-xl text-sm" />
              <input name="email" type="email" placeholder="Email" required className="w-full px-4 py-3 border rounded-xl text-sm" />
              <input name="phone" placeholder="Phone" className="w-full px-4 py-3 border rounded-xl text-sm" />
              <input name="password" type="password" placeholder="Password" required minLength={6} className="w-full px-4 py-3 border rounded-xl text-sm" />
              <button type="submit" disabled={loading} className="w-full bg-gray-900 text-white rounded-full py-3 text-sm font-semibold">{loading ? 'Creating account…' : 'Create Account'}</button>
              <p className="text-xs text-center text-gray-500">Have an account? <button type="button" onClick={() => setMode('login')} className="underline">Sign in</button></p>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-3">
              <p className="text-xs text-gray-500">Enter your email to receive a password reset link.</p>
              <input name="email" type="email" placeholder="Email" required className="w-full px-4 py-3 border rounded-xl text-sm" />
              <button type="submit" disabled={loading} className="w-full bg-gray-900 text-white rounded-full py-3 text-sm font-semibold">{loading ? 'Sending…' : 'Send Reset Link'}</button>
              <p className="text-xs text-center text-gray-500"><button type="button" onClick={() => setMode('login')} className="underline">Back to sign in</button></p>
            </form>
          )}

          {mode === 'profile' && profile && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">{profile.name}</p>
                  <p className="text-xs text-gray-500">{profile.email}</p>
                </div>
                <button onClick={handleLogout} className="text-xs underline text-red-600">Logout</button>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2">Addresses</h3>
                {addresses.length === 0 && <p className="text-xs text-gray-500">No addresses saved.</p>}
                <div className="space-y-2">
                  {addresses.map(a => (
                    <div key={a.id} className="border rounded-xl p-3 text-xs">
                      <p className="font-medium">{a.label}</p>
                      <p>{a.full_name}, {a.phone}</p>
                      <p>{a.line1}, {a.line2}</p>
                      <p>{a.city}, {a.state} - {a.pincode}</p>
                      <button onClick={() => handleDeleteAddress(a.id)} className="text-red-600 underline mt-1">Remove</button>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddAddress} className="mt-3 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input name="label" placeholder="Label (Home/Office)" required className="px-3 py-2 border rounded-lg text-xs" />
                    <input name="full_name" placeholder="Full Name" required className="px-3 py-2 border rounded-lg text-xs" />
                    <input name="phone" placeholder="Phone" required className="px-3 py-2 border rounded-lg text-xs" />
                    <input name="line1" placeholder="Address Line 1" required className="px-3 py-2 border rounded-lg text-xs" />
                    <input name="line2" placeholder="Address Line 2" className="px-3 py-2 border rounded-lg text-xs" />
                    <input name="city" placeholder="City" required className="px-3 py-2 border rounded-lg text-xs" />
                    <input name="district" placeholder="District" className="px-3 py-2 border rounded-lg text-xs" />
                    <input name="state" placeholder="State" required className="px-3 py-2 border rounded-lg text-xs" />
                    <input name="pincode" placeholder="Pincode" required className="px-3 py-2 border rounded-lg text-xs" />
                    <input name="country" placeholder="Country" className="px-3 py-2 border rounded-lg text-xs" />
                  </div>
                  <button type="submit" className="px-4 py-2 bg-gray-900 text-white rounded-full text-xs font-semibold">Add Address</button>
                </form>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2">Order History</h3>
                {orders.length === 0 && <p className="text-xs text-gray-500">No orders yet.</p>}
                <div className="space-y-2">
                  {orders.map(o => (
                    <div key={o.id} className="border rounded-xl p-3 text-xs">
                      <div className="flex justify-between">
                        <span className="font-mono">{o.order_number}</span>
                        <span className="text-gray-500">{new Date(o.created_at).toLocaleDateString('en-IN')}</span>
                      </div>
                      <p>Total: ₹{o.total.toLocaleString('en-IN')}</p>
                      <p>Status: {o.status} | Payment: {o.payment_status} | {o.payment_method}</p>
                      {o.items?.length > 0 && (
                        <ul className="mt-1 list-disc list-inside">
                          {o.items.map((item: any) => (
                            <li key={item.id}>{item.product_name} x{item.qty} — ₹{item.line_total}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
