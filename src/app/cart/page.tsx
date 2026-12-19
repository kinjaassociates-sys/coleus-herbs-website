'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { useCart } from '@/lib/cart/CartProvider'
import { FaArrowRight, FaTrash, FaPlus, FaMinus, FaCheck, FaSpinner, FaShieldAlt, FaEnvelope } from 'react-icons/fa'
import { slugMap } from '@/lib/v16-products'
import { PageHeader } from '@/components/luxury/primitives'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function CartPage() {
  const { resolved, total, count, setQty, remove, clear } = useCart()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: 'India',
    note: '',
  })
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const hasPriced = resolved.some((i) => i.unitPrice > 0)

  const update = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            address: form.note,
            pincode: '',
          },
          items: resolved.map((i) => ({
            id: i.slug,
            name: i.product.name,
            price: i.unitPrice,
            qty: i.qty,
            image: i.product.image,
          })),
          subtotal: total,
          shipping: 0,
          total,
        }),
      })
      const json = await res.json()
      if (json.ok) {
        setStatus('success')
        setMessage(json.message || 'Your order has been placed successfully.')
        clear()
      } else {
        setStatus('error')
        setMessage(json.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Could not reach the server. Please check your connection and try again.')
    }
  }

  return (
    <main>
      <Navbar />
      <PageHeader
        dark
        crumbs={['Home', 'Cart']}
        kicker="Your Selection"
        title="Shopping Cart"
        subtitle="Review your products, confirm the details, and send your enquiry. We&rsquo;ll confirm stock and pricing personally."
      />

      <section className="bg-ivory py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {status === 'success' ? (
            <div className="max-w-2xl mx-auto text-center bg-white rounded-3xl border border-gold-300/40 p-10 md:p-14 shadow-sm">
              <div className="w-20 h-20 mx-auto rounded-full bg-primary-700 flex items-center justify-center mb-6">
                <FaCheck className="text-gold-400" size={32} />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900 mb-3">
                Enquiry Received
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">{message}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
                >
                  Continue shopping <FaArrowRight size={13} />
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-50 transition-colors"
                >
                  Back home
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              {/* Cart items */}
              <div className="lg:col-span-2 space-y-5">
                {resolved.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-gray-100 p-10 md:p-14 text-center">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gold-500/10 flex items-center justify-center mb-5">
                      <FaTrash className="text-gold-500" size={28} />
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-gray-900 mb-2">
                      Your cart is empty
                    </h3>
                    <p className="text-gray-500 mb-7">Add products to begin your enquiry.</p>
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
                    >
                      Browse products <FaArrowRight size={13} />
                    </Link>
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="font-serif font-semibold text-gray-900 text-lg">
                        {count} {count === 1 ? 'item' : 'items'}
                      </h3>
                      <button
                        type="button"
                        onClick={clear}
                        className="text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors"
                      >
                        Clear cart
                      </button>
                    </div>
                    <ul className="divide-y divide-gray-50">
                      {resolved.map((item) => (
                        <li key={`${item.slug}::${item.size ?? ''}`} className="p-5 flex gap-5">
                          <div className="w-24 h-24 rounded-2xl bg-ivory border border-gray-100 overflow-hidden shrink-0">
                            <Image
                              src={item.product.image}
                              alt={item.product.name}
                              fill
                              sizes="96px"
                              className="object-contain p-2"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <Link
                              href={`/products/${item.isV16 ? (slugMap[Number(item.slug)] || item.slug) : item.slug}`}
                              className="font-medium text-gray-900 hover:text-primary-700 transition-colors line-clamp-2"
                            >
                              {item.product.name}
                            </Link>
                            <p className="text-xs text-gray-500 mt-1">
                              {item.product.category}
                              {item.size ? ` · ${item.size}` : ''}
                            </p>
                            <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                              <div className="inline-flex items-center border border-gray-200 rounded-full">
                                <button
                                  type="button"
                                  onClick={() => setQty(item.slug, item.size, item.qty - 1)}
                                  className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900"
                                  aria-label="Decrease quantity"
                                >
                                  <FaMinus size={10} />
                                </button>
                                <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                                <button
                                  type="button"
                                  onClick={() => setQty(item.slug, item.size, item.qty + 1)}
                                  className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900"
                                  aria-label="Increase quantity"
                                >
                                  <FaPlus size={10} />
                                </button>
                              </div>
                              {item.unitPrice > 0 ? (
                                <span className="font-semibold text-gray-900">
                                  ₹{(item.unitPrice * item.qty).toLocaleString('en-IN')}
                                </span>
                              ) : (
                                <span className="text-xs font-medium text-secondary-700 bg-secondary-100 px-2.5 py-1 rounded-full">
                                  B2B / Enquiry
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => remove(item.slug, item.size)}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                                aria-label={`Remove ${item.product.name}`}
                              >
                                <FaTrash size={13} />
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Checkout form */}
              {resolved.length > 0 && (
                <div className="bg-white rounded-3xl border border-gold-300/40 p-6 md:p-8 shadow-sm lg:sticky lg:top-28">
                  <h3 className="text-xl font-serif font-semibold text-gray-900 mb-1">
                    Send your enquiry
                  </h3>
                  <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                    No online payment needed. Share your details and we&rsquo;ll confirm
                    stock, pricing and shipping personally.
                  </p>

                  {hasPriced && (
                    <div className="flex items-center justify-between mb-6 pb-5 border-b border-gray-100">
                      <span className="text-sm text-gray-500">Estimated subtotal</span>
                      <span className="text-2xl font-bold text-gray-900">
                        ₹{total.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}

                  <form onSubmit={submit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                        Full name <span className="text-gold-600">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={update('name')}
                        className="w-full px-4 py-3 bg-ivory border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                        Email <span className="text-gold-600">*</span>
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        className="w-full px-4 py-3 bg-ivory border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                        Phone / WhatsApp (optional)
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={update('phone')}
                        className="w-full px-4 py-3 bg-ivory border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                        placeholder="+91 …"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                        Country
                      </label>
                      <input
                        type="text"
                        value={form.country}
                        onChange={update('country')}
                        className="w-full px-4 py-3 bg-ivory border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                        Notes (pack sizes, shipping address, etc.)
                      </label>
                      <textarea
                        rows={3}
                        value={form.note}
                        onChange={update('note')}
                        className="w-full px-4 py-3 bg-ivory border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 resize-none"
                        placeholder="Anything we should know?"
                      />
                    </div>

                    {status === 'error' && message && (
                      <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                        {message}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <FaSpinner size={15} className="animate-spin" /> Sending…
                        </>
                      ) : (
                        <>
                          Send enquiry <FaArrowRight size={13} />
                        </>
                      )}
                    </button>
                  </form>

                  <div className="mt-6 space-y-2.5 text-xs text-gray-500">
                    <p className="flex items-center gap-2">
                      <FaShieldAlt className="text-gold-500" size={13} /> Your details are only
                      used to fulfil this enquiry.
                    </p>
                    <p className="flex items-center gap-2">
                      <FaEnvelope className="text-gold-500" size={13} /> Replies within 1–2
                      business days.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
