'use client'

import { useEffect, useState } from 'react'
import { useSupabase } from '@/components/SupabaseProvider'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type Address = { id: string; label: string; full_name: string; phone: string; line1: string; line2: string | null; city: string; district: string | null; state: string; pincode: string; country: string; is_default: boolean }
type Order = { id: string; order_number: string; status: string; payment_status: string; payment_method: string; total: number; created_at: string; items: any[] }

export default function AccountPage() {
  const supabase = useSupabase()
  const router = useRouter()
  const [profile, setProfile] = useState<{ name: string; email: string; phone: string } | null>(null)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'profile' | 'addresses' | 'orders'>('profile')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Address form state
  const [addrForm, setAddrForm] = useState({ label: 'Address', full_name: '', phone: '', line1: '', line2: '', city: '', district: '', state: '', pincode: '', country: 'India', is_default: false })
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) { router.replace('/'); return }
    const db = supabase as any
    const { data: prof } = await db.from('profiles').select('*').eq('id', session.user.id).single()
    if (prof) setProfile({ name: prof.name, email: prof.email, phone: prof.phone || '' })
    const [{ data: addrs }, { data: ords }] = await Promise.all([
      db.from('addresses').select('*').eq('user_id', session.user.id).order('is_default', { ascending: false }),
      db.from('orders').select('*, order_items(*)').eq('user_id', session.user.id).order('created_at', { ascending: false }),
    ])
    setAddresses((addrs || []) as Address[])
    setOrders((ords || []).map((o: any) => ({ ...o, items: o.order_items || [] })) as Order[])
    setLoading(false)
  }

  async function addAddress(e: React.FormEvent) {
    e.preventDefault()
    setError(''); setSuccess('')
    const db = supabase as any
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) return
    const payload = { ...addrForm, user_id: session.user.id }
    if (editingId) {
      const { error } = await db.from('addresses').update(payload).eq('id', editingId)
      if (error) setError(error.message)
      else { setSuccess('Address updated'); setEditingId(null); resetAddrForm(); load() }
    } else {
      const { error } = await db.from('addresses').insert(payload)
      if (error) setError(error.message)
      else { setSuccess('Address added'); resetAddrForm(); load() }
    }
  }

  function resetAddrForm() {
    setAddrForm({ label: 'Address', full_name: '', phone: '', line1: '', line2: '', city: '', district: '', state: '', pincode: '', country: 'India', is_default: false })
  }

  function editAddress(a: Address) {
    setAddrForm({ label: a.label, full_name: a.full_name, phone: a.phone, line1: a.line1, line2: a.line2 || '', city: a.city, district: a.district || '', state: a.state, pincode: a.pincode, country: a.country, is_default: a.is_default })
    setEditingId(a.id)
  }

  async function deleteAddress(id: string) {
    const db = supabase as any
    await db.from('addresses').delete().eq('id', id)
    load()
  }

  async function logout() {
    await supabase.auth.signOut()
    router.replace('/')
  }

  if (loading) return <div className="text-center py-20 text-gray-500">Loading…</div>

  const statusColors: Record<string, string> = { pending: 'bg-yellow-100 text-yellow-800', confirmed: 'bg-blue-100 text-blue-800', processing: 'bg-purple-100 text-purple-800', packed: 'bg-indigo-100 text-indigo-800', shipped: 'bg-teal-100 text-teal-800', delivered: 'bg-green-100 text-green-800', cancelled: 'bg-red-100 text-red-800' }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif font-semibold text-gray-900">My Account</h1>
        <button onClick={logout} className="text-sm text-gray-500 hover:text-gray-900 underline">Sign out</button>
      </div>

      {error && <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</p>}
      {success && <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl px-4 py-3">{success}</p>}

      <div className="flex gap-2 mb-6">
        {(['profile', 'addresses', 'orders'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-full text-sm font-medium ${tab === t ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            {t === 'profile' ? 'Profile' : t === 'addresses' ? 'Addresses' : 'Order History'}
          </button>
        ))}
      </div>

      {tab === 'profile' && profile && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8">
          <h2 className="text-xl font-serif font-semibold mb-4">Profile</h2>
          <div className="space-y-3 text-sm">
            <p><span className="text-gray-500">Name:</span> <span className="font-medium">{profile.name}</span></p>
            <p><span className="text-gray-500">Email:</span> <span className="font-medium">{profile.email}</span></p>
            <p><span className="text-gray-500">Phone:</span> <span className="font-medium">{profile.phone || 'Not set'}</span></p>
          </div>
        </div>
      )}

      {tab === 'addresses' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8">
            <h2 className="text-xl font-serif font-semibold mb-4">{editingId ? 'Edit' : 'Add'} Address</h2>
            <form onSubmit={addAddress} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required value={addrForm.full_name} onChange={e => setAddrForm({...addrForm, full_name: e.target.value})} placeholder="Full name" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <input required value={addrForm.phone} onChange={e => setAddrForm({...addrForm, phone: e.target.value})} placeholder="Phone" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <input required value={addrForm.line1} onChange={e => setAddrForm({...addrForm, line1: e.target.value})} placeholder="Address line 1" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm md:col-span-2" />
              <input value={addrForm.line2} onChange={e => setAddrForm({...addrForm, line2: e.target.value})} placeholder="Address line 2" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm md:col-span-2" />
              <input required value={addrForm.city} onChange={e => setAddrForm({...addrForm, city: e.target.value})} placeholder="City" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <input value={addrForm.district} onChange={e => setAddrForm({...addrForm, district: e.target.value})} placeholder="District" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <input required value={addrForm.state} onChange={e => setAddrForm({...addrForm, state: e.target.value})} placeholder="State" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <input required value={addrForm.pincode} onChange={e => setAddrForm({...addrForm, pincode: e.target.value})} placeholder="Pincode" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={addrForm.is_default} onChange={e => setAddrForm({...addrForm, is_default: e.target.checked})} /> Set as default
              </label>
              <div className="flex gap-2">
                <button type="submit" className="px-5 py-3 bg-gray-900 text-white rounded-full text-sm font-medium">{editingId ? 'Update' : 'Save'} Address</button>
                {editingId && <button type="button" onClick={() => { setEditingId(null); resetAddrForm() }} className="px-5 py-3 border border-gray-300 rounded-full text-sm">Cancel</button>}
              </div>
            </form>
          </div>
          <div className="space-y-3">
            {addresses.map(a => (
              <div key={a.id} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-start justify-between">
                <div>
                  <p className="font-medium text-sm">{a.label} {a.is_default && <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full ml-2">Default</span>}</p>
                  <p className="text-sm text-gray-600 mt-1">{a.full_name} · {a.phone}</p>
                  <p className="text-sm text-gray-600">{a.line1}{a.line2 ? ', ' + a.line2 : ''}, {a.city}, {a.state} {a.pincode}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => editAddress(a)} className="text-xs text-gray-500 hover:text-gray-900 underline">Edit</button>
                  <button onClick={() => deleteAddress(a.id)} className="text-xs text-red-500 hover:text-red-700">Delete</button>
                </div>
              </div>
            ))}
            {addresses.length === 0 && <p className="text-sm text-gray-500">No addresses saved yet.</p>}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 && <p className="text-sm text-gray-500">No orders yet.</p>}
          {orders.map(o => (
            <Link key={o.id} href={`/order/${o.id}`} className="block bg-white rounded-2xl border border-gray-100 p-5 hover:border-gray-200 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-sm">{o.order_number}</p>
                <span className={`text-xs px-2.5 py-1 rounded-full ${statusColors[o.status] || 'bg-gray-100 text-gray-700'}`}>{o.status}</span>
              </div>
              <p className="text-xs text-gray-500">{new Date(o.created_at).toLocaleDateString('en-IN', { dateStyle: 'medium' })} · {o.items?.length || 0} items · <span className="font-medium text-gray-900">₹{o.total?.toLocaleString('en-IN')}</span></p>
              <p className="text-xs text-gray-500 mt-1">Payment: {o.payment_method} · {o.payment_status}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
