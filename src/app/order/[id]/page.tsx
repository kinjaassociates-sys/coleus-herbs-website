'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSupabase } from '@/components/SupabaseProvider'

type Order = { id: string; order_number: string; status: string; payment_status: string; payment_method: string; total: number; created_at: string; items: any[]; shipping_name: string; shipping_phone: string; shipping_line1: string; shipping_city: string; shipping_state: string; shipping_pincode: string; subtotal: number; shipping_charge: number; discount_amount: number }

const statusSteps = ['pending', 'confirmed', 'processing', 'packed', 'shipped', 'delivered']

export default function OrderPage({ params }: { params: { id: string } }) {
  const supabase = useSupabase()
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const db = supabase as any
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) { router.replace('/'); return }
    const { data } = await db.from('orders').select('*, order_items(*)').eq('id', params.id).single()
    if (data) {
      setOrder({ ...data, items: data.order_items || [] })
      if (data.user_id !== session.user.id) router.replace('/')
    } else {
      router.replace('/')
    }
    setLoading(false)
  }

  if (loading) return <div className="text-center py-20 text-gray-500">Loading order…</div>
  if (!order) return null

  const currentStatusIndex = statusSteps.indexOf(order.status)

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-serif font-semibold mb-2">Order {order.order_number}</h1>
      <p className="text-sm text-gray-500 mb-8">{new Date(order.created_at).toLocaleString('en-IN')}</p>

      <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 mb-6">
        <h2 className="text-xl font-serif font-semibold mb-4">Order Status</h2>
        <div className="flex items-center justify-between mb-6">
          {statusSteps.map((step, i) => (
            <div key={step} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${i <= currentStatusIndex ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-400'}`}>
                {i <= currentStatusIndex ? '✓' : i + 1}
              </div>
              <span className={`text-xs capitalize ${i <= currentStatusIndex ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>{step}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div><span className="text-gray-500">Payment:</span> <span className="font-medium capitalize">{order.payment_method}</span></div>
          <div><span className="text-gray-500">Status:</span> <span className="font-medium capitalize">{order.payment_status}</span></div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 mb-6">
        <h2 className="text-xl font-serif font-semibold mb-4">Items</h2>
        <div className="space-y-4">
          {order.items?.map((item: any) => (
            <div key={item.id} className="flex justify-between items-center">
              <div>
                <p className="font-medium text-sm">{item.product_name}</p>
                <p className="text-xs text-gray-500">Qty: {item.qty} × ₹{item.unit_price}</p>
              </div>
              <p className="font-medium text-sm">₹{(item.line_total || item.unit_price * item.qty).toLocaleString('en-IN')}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 mt-4 pt-4 space-y-2">
          <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>₹{(order.subtotal || 0).toLocaleString('en-IN')}</span></div>
          {order.discount_amount > 0 && <div className="flex justify-between text-sm text-green-700"><span>Discount</span><span>-₹{order.discount_amount.toLocaleString('en-IN')}</span></div>}
          <div className="flex justify-between text-sm text-gray-600"><span>Shipping</span><span>{order.shipping_charge ? `₹${order.shipping_charge}` : 'Free'}</span></div>
          <div className="flex justify-between text-lg font-bold"><span>Total</span><span>₹{(order.total || 0).toLocaleString('en-IN')}</span></div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8">
        <h2 className="text-xl font-serif font-semibold mb-4">Shipping Address</h2>
        <p className="text-sm text-gray-700">{order.shipping_name} · {order.shipping_phone}</p>
        <p className="text-sm text-gray-700">{order.shipping_line1}, {order.shipping_city}, {order.shipping_state} {order.shipping_pincode}</p>
      </div>
    </main>
  )
}
