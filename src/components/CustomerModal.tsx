'use client'

import Link from 'next/link'
import { FaTimes } from 'react-icons/fa'
import { useState, useEffect, type FormEvent } from 'react'

type Customer = {
  id: string
  name: string
  email: string
  phone: string
  passwordHash: string
  addresses: { label: string; line1: string; line2?: string; city: string; state: string; pincode: string; country: string }[]
  createdAt: number
}

type Order = {
  id: string
  customerId: string
  customerName: string
  email: string
  phone: string
  shippingAddress: string
  pincode: string
  items: { id: number | string; name: string; price: number; qty: number; image: string }[]
  subtotal: number
  shipping: number
  total: number
  status: 'received' | 'confirmed' | 'shipped' | 'delivered'
  createdAt: number
}

const STORAGE_CUSTOMERS = 'coleus:customers'
const STORAGE_ORDERS = 'coleus:orders'
const STORAGE_SESSION = 'coleus:customer-session'

async function hashPassword(password: string) {
  const data = new TextEncoder().encode(password + 'coleus-herbs-salt')
  const hash = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

function getCustomers(): Customer[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_CUSTOMERS) || '[]') }
  catch { return [] }
}

function saveCustomers(customers: Customer[]) {
  localStorage.setItem(STORAGE_CUSTOMERS, JSON.stringify(customers))
}

function getOrders(): Order[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_ORDERS) || '[]') }
  catch { return [] }
}

function saveOrders(orders: Order[]) {
  localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders))
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9)
}

type Mode = 'login' | 'register' | 'forgot' | 'profile' | 'orders'

export default function CustomerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mode, setMode] = useState<Mode>('login')
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!open) {
      setMode('login')
      setError('')
      setSuccess('')
      setLoading(false)
      return
    }
    const session = localStorage.getItem(STORAGE_SESSION)
    if (session) {
      const c = getCustomers().find((x) => x.id === session) || null
      setCustomer(c)
      if (c) {
        setOrders(getOrders().filter((o) => o.customerId === c.id).sort((a, b) => b.createdAt - a.createdAt))
        setMode('profile')
      } else {
        setMode('login')
      }
    }
  }, [open])

  async function handleRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim()
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim().toLowerCase()
    const phone = (form.elements.namedItem('phone') as HTMLInputElement).value.trim()
    const password = (form.elements.namedItem('password') as HTMLInputElement).value
    if (!name || !email || !password) { setError('Name, email and password are required.'); setLoading(false); return }
    const customers = getCustomers()
    if (customers.some((c) => c.email === email)) { setError('Email already registered.'); setLoading(false); return }
    const hash = await hashPassword(password)
    const newCustomer: Customer = { id: generateId(), name, email, phone, passwordHash: hash, addresses: [], createdAt: Date.now() }
    customers.push(newCustomer)
    saveCustomers(customers)
    localStorage.setItem(STORAGE_SESSION, newCustomer.id)
    setCustomer(newCustomer)
    setOrders([])
    setMode('profile')
    setSuccess('Registration successful!')
    setLoading(false)
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const form = e.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim().toLowerCase()
    const password = (form.elements.namedItem('password') as HTMLInputElement).value
    const hash = await hashPassword(password)
    const customers = getCustomers()
    const found = customers.find((c) => c.email === email && c.passwordHash === hash)
    if (!found) { setError('Invalid email or password.'); setLoading(false); return }
    localStorage.setItem(STORAGE_SESSION, found.id)
    setCustomer(found)
    setOrders(getOrders().filter((o) => o.customerId === found.id).sort((a, b) => b.createdAt - a.createdAt))
    setMode('profile')
    setLoading(false)
  }

  async function handleForgot(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const form = e.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim().toLowerCase()
    const customers = getCustomers()
    const found = customers.find((c) => c.email === email)
    if (!found) { setError('No account found with that email.'); setLoading(false); return }
    const newPassword = generateId().slice(0, 8)
    found.passwordHash = await hashPassword(newPassword)
    saveCustomers(customers)
    setSuccess(`Password reset successful. Your new password is: ${newPassword}`)
    setMode('login')
    setLoading(false)
  }

  function handleLogout() {
    localStorage.removeItem(STORAGE_SESSION)
    setCustomer(null)
    setOrders([])
    setMode('login')
  }

  function handleAddAddress(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!customer) return
    const form = e.currentTarget
    const line1 = (form.elements.namedItem('line1') as HTMLInputElement).value.trim()
    const line2 = (form.elements.namedItem('line2') as HTMLInputElement).value.trim()
    const city = (form.elements.namedItem('city') as HTMLInputElement).value.trim()
    const state = (form.elements.namedItem('state') as HTMLInputElement).value.trim()
    const pincode = (form.elements.namedItem('pincode') as HTMLInputElement).value.trim()
    const label = (form.elements.namedItem('label') as HTMLInputElement).value.trim() || 'Address'
    const updated = { ...customer, addresses: [...customer.addresses, { label, line1, line2, city, state, pincode, country: 'India' }] }
    saveCustomers(getCustomers().map((c) => (c.id === updated.id ? updated : c)))
    setCustomer(updated)
    setSuccess('Address added.')
    form.reset()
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
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-900 p-1"><FaTimes /></button>
        </div>

        <div className="px-6 py-5">
          {error && <p className="mb-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</p>}
          {success && <p className="mb-3 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl px-4 py-3">{success}</p>}

          {mode === 'login' && (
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
              <input name="password" type="password" required placeholder="Password" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <button disabled={loading} className="w-full bg-black text-white border-0 rounded-[12px] py-3 font-semibold text-sm hover:bg-black/80 disabled:opacity-60">{loading ? 'Creating account…' : 'Create account'}</button>
              <button type="button" onClick={() => setMode('login')} className="w-full text-xs text-gray-500 underline">Already have an account? Sign in</button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-3">
              <p className="text-sm text-gray-600">Enter your registered email and we will reset your password.</p>
              <input name="email" type="email" required placeholder="Email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
              <button disabled={loading} className="w-full bg-black text-white border-0 rounded-[12px] py-3 font-semibold text-sm hover:bg-black/80 disabled:opacity-60">{loading ? 'Resetting…' : 'Reset password'}</button>
              <button type="button" onClick={() => setMode('login')} className="w-full text-xs text-gray-500 underline">Back to sign in</button>
            </form>
          )}

          {mode === 'profile' && customer && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium text-gray-900">{customer.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium text-gray-900">{customer.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Mobile</p>
                <p className="font-medium text-gray-900">{customer.phone || '—'}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-2">Saved Addresses</p>
                {customer.addresses.length === 0 && <p className="text-xs text-gray-500">No saved addresses yet.</p>}
                <ul className="space-y-2">
                  {customer.addresses.map((a, idx) => (
                    <li key={idx} className="text-xs text-gray-700 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
                      <p className="font-semibold">{a.label}</p>
                      <p>{a.line1}{a.line2 ? ', ' + a.line2 : ''}</p>
                      <p>{a.city}, {a.state} - {a.pincode}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <form onSubmit={handleAddAddress} className="space-y-2">
                <p className="text-sm font-semibold text-gray-900">Add Address</p>
                <input name="label" placeholder="Label (Home / Office)" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                <input name="line1" required placeholder="Address line 1" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                <input name="line2" placeholder="Address line 2" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                <div className="grid grid-cols-2 gap-2">
                  <input name="city" required placeholder="City" className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                  <input name="state" required placeholder="State" className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                </div>
                <input name="pincode" required placeholder="PIN code" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                <button type="submit" className="w-full bg-black text-white border-0 rounded-[12px] py-2.5 text-sm font-semibold">Save address</button>
              </form>
              <button onClick={() => setMode('orders')} className="w-full border border-gray-200 rounded-[12px] py-2.5 text-sm font-semibold">View Orders</button>
              <button onClick={handleLogout} className="w-full text-red-600 text-sm font-semibold">Log out</button>
            </div>
          )}

          {mode === 'orders' && (
            <div className="space-y-3">
              {orders.length === 0 && <p className="text-sm text-gray-600">No orders yet.</p>}
              {orders.map((order) => (
                <div key={order.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                    <span>#{order.id}</span>
                    <span className="capitalize">{order.status}</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">Shipping: {order.shippingAddress}, {order.pincode}</p>
                  <ul className="space-y-1">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="text-xs text-gray-700">• {item.name} × {item.qty}</li>
                    ))}
                  </ul>
                  <p className="text-xs font-semibold text-gray-900 mt-2">Total: ₹{order.total.toFixed(2)}</p>
                </div>
              ))}
              <button onClick={() => setMode('profile')} className="w-full border border-gray-200 rounded-[12px] py-2.5 text-sm font-semibold">Back to profile</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
