'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCart } from '@/lib/cart/CartProvider'
import { v16Products, slugMap } from '@/lib/v16-products'

type Address = { id: string; label: string; full_name: string; phone: string; line1: string; line2: string | null; city: string; district: string | null; state: string; pincode: string; country: string; is_default: boolean }

export default function CheckoutPage() {
  const router = useRouter()
  const { resolved, total, count, clear } = useCart()
  const [user, setUser] = useState<any>(null)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [selectedAddress, setSelectedAddress] = useState<string>('')
  const [paymentMethod, setPaymentMethod] = useState<'enquiry' | 'cod' | 'payu'>('enquiry')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [orderResult, setOrderResult] = useState<any>(null)

  const [form, setForm] = useState({ name: '', email: '', phone: '', note: '' })
  const [useNewAddress, setUseNewAddress] = useState(false)
  const [newAddress, setNewAddress] = useState({ full_name: '', phone: '', line1: '', line2: '', city: '', district: '', state: '', pincode: '', country: 'India' })

  useEffect(() => {
    loadUser()
  }, [])

  function loadUser() {
    try {
      const stored = localStorage.getItem('coleus:session')
      if (stored) setUser(JSON.parse(stored))
    } catch {}
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const address = useNewAddress ? newAddress : addresses.find(a => a.id === selectedAddress)
      if (!address) { setError('Please select or enter a shipping address.'); setLoading(false); return }

      const apiEndpoint = paymentMethod === 'payu' ? '/api/payu/order' : '/api/orders'
      const payload = {
        customer: { name: form.name, email: form.email, phone: form.phone, address: `${address.line1}${address.line2 ? ', ' + address.line2 : ''}, ${address.city}, ${address.state} ${address.pincode}`, pincode: address.pincode },
        items: resolved.map(i => ({
          product_id: i.isV16 ? Number(i.slug) : Number(i.slug),
          name: i.product.name,
          price: i.unitPrice,
          qty: i.qty,
          image: i.product.image,
          slug: i.slug,
        })),
        subtotal: total,
        shipping: 0,
        total,
        address: {
          full_name: form.name,
          email: form.email,
          phone: form.phone,
          line1: address.line1,
          line2: address.line2 || '',
          city: address.city,
          state: address.state,
          pincode: address.pincode,
          country: address.country || 'India',
        },
        payment_method: paymentMethod,
      }

      const res = await fetch(apiEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const json = await res.json()
      if (json.ok) {
        if (paymentMethod === 'payu' && json.payu) {
          // Redirect to PayU payment page
          const form = document.createElement('form')
          form.method = 'POST'
          form.action = json.payu.url

          Object.entries({
            key: json.payu.key,
            txnid: json.payu.txnid,
            amount: json.payu.amount,
            productinfo: json.payu.productinfo,
            firstname: json.payu.firstname,
            email: json.payu.email,
            hash: json.payu.hash,
            surl: json.payu.surl,
            furl: json.payu.furl,
          }).forEach(([key, value]) => {
            const input = document.createElement('input')
            input.type = 'hidden'
            input.name = key
            input.value = value
            form.appendChild(input)
          })

          document.body.appendChild(form)
          form.submit()
        } else {
          clear()
          setOrderResult(json)
        }
      } else {
        setError(json.error || 'Failed to place order.')
      }
    } catch {
      setError('Network error.')
    } finally {
      setLoading(false)
    }
  }

  if (resolved.length === 0 && !orderResult) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-serif mb-4">Your cart is empty</h1>
        <button onClick={() => router.push('/products')} className="px-6 py-3 bg-gray-900 text-white rounded-full text-sm font-medium">Continue shopping</button>
      </main>
    )
  }

  if (orderResult) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-700"><path d="M5 13l4 4L19 7"/></svg>
        </div>
        <h1 className="text-2xl font-serif font-semibold mb-2">Order Placed</h1>
        <p className="text-gray-600 mb-1">Order ID: <span className="font-medium">{orderResult.orderId}</span></p>
        <p className="text-sm text-gray-500 mb-6">We&rsquo;ll confirm stock and pricing shortly.</p>
        <div className="flex justify-center gap-3">
          <button onClick={() => router.push('/products')} className="px-6 py-3 bg-gray-900 text-white rounded-full text-sm font-medium">Continue shopping</button>
          <button onClick={() => router.push('/')} className="px-6 py-3 border border-gray-300 rounded-full text-sm">Back home</button>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-serif font-semibold mb-8">Checkout</h1>
      <form onSubmit={submit} className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {error && <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</p>}

          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif font-semibold">Contact</h2>
            <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Full name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
            <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
            <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Phone / WhatsApp" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
            <textarea value={form.note} onChange={e => setForm({...form, note: e.target.value})} placeholder="Notes (optional)" rows={3} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm resize-none" />
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif font-semibold">Shipping Address</h2>
            {addresses.length > 0 && !useNewAddress && (
              <div className="space-y-2">
                {addresses.map(a => (
                  <label key={a.id} className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer ${selectedAddress === a.id ? 'border-gray-900 bg-gray-50' : 'border-gray-200'}`}>
                    <input type="radio" name="address" value={a.id} checked={selectedAddress === a.id} onChange={() => setSelectedAddress(a.id)} className="mt-1" />
                    <div className="text-sm">
                      <p className="font-medium">{a.label} {a.is_default && <span className="text-xs bg-gray-200 px-2 py-0.5 rounded-full ml-2">Default</span>}</p>
                      <p className="text-gray-600">{a.full_name} · {a.phone}</p>
                      <p className="text-gray-600">{a.line1}{a.line2 ? ', ' + a.line2 : ''}, {a.city}, {a.state} {a.pincode}</p>
                    </div>
                  </label>
                ))}
                <button type="button" onClick={() => setUseNewAddress(true)} className="text-sm text-gray-500 hover:text-gray-900 underline">Use a new address</button>
              </div>
            )}
            {(useNewAddress || addresses.length === 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required value={newAddress.full_name} onChange={e => setNewAddress({...newAddress, full_name: e.target.value})} placeholder="Full name" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                <input required value={newAddress.phone} onChange={e => setNewAddress({...newAddress, phone: e.target.value})} placeholder="Phone" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                <input required value={newAddress.line1} onChange={e => setNewAddress({...newAddress, line1: e.target.value})} placeholder="Address line 1" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm md:col-span-2" />
                <input value={newAddress.line2} onChange={e => setNewAddress({...newAddress, line2: e.target.value})} placeholder="Address line 2" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm md:col-span-2" />
                <input required value={newAddress.city} onChange={e => setNewAddress({...newAddress, city: e.target.value})} placeholder="City" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                <input value={newAddress.district} onChange={e => setNewAddress({...newAddress, district: e.target.value})} placeholder="District" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                <input required value={newAddress.state} onChange={e => setNewAddress({...newAddress, state: e.target.value})} placeholder="State" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                <input required value={newAddress.pincode} onChange={e => setNewAddress({...newAddress, pincode: e.target.value})} placeholder="Pincode" className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm" />
                {addresses.length > 0 && <button type="button" onClick={() => setUseNewAddress(false)} className="text-sm text-gray-500 hover:text-gray-900 underline md:col-span-2">Use saved address instead</button>}
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif font-semibold">Payment Method</h2>
            <div className="space-y-2">
              {[
                { value: 'enquiry', label: 'Send enquiry', desc: 'We&rsquo;ll confirm stock and pricing.' },
                { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive.' },
                { value: 'payu', label: 'Pay Online (PayU)', desc: 'UPI, card, netbanking. Test mode enabled.' },
              ].map(pm => (
                <label key={pm.value} className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer ${paymentMethod === pm.value ? 'border-gray-900 bg-gray-50' : 'border-gray-200'}`}>
                  <input type="radio" name="payment" value={pm.value} checked={paymentMethod === pm.value} onChange={() => setPaymentMethod(pm.value as any)} className="mt-1" />
                  <div className="text-sm">
                    <p className="font-medium">{pm.label}</p>
                    <p className="text-gray-500">{pm.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl border border-gray-100 p-6 lg:sticky lg:top-28 space-y-4">
            <h3 className="font-serif font-semibold text-lg">Order Summary</h3>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {resolved.map(item => (
                <div key={item.slug} className="flex gap-3">
                  <div className="w-14 h-14 rounded-lg bg-gray-50 border border-gray-100 overflow-hidden shrink-0 relative">
                    <Image src={item.product.image} alt={item.product.name} fill sizes="56px" className="object-contain p-1" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                    <p className="text-sm font-semibold">₹{(item.unitPrice * item.qty).toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>₹{total.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-sm text-gray-600"><span>Shipping</span><span>{total >= 999 ? 'Free' : '₹0'}</span></div>
              <div className="flex justify-between text-lg font-bold"><span>Total</span><span>₹{total.toLocaleString('en-IN')}</span></div>
            </div>
            <button type="submit" disabled={loading} className="w-full py-4 bg-gray-900 text-white rounded-full font-medium disabled:opacity-60">
              {loading ? 'Processing…' : paymentMethod === 'payu' || paymentMethod === 'online' ? 'Pay Now' : 'Place Order'}
            </button>
          </div>
        </div>
      </form>
    </main>
  )
}
