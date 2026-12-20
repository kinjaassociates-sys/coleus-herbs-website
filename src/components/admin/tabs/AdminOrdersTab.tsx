'use client'

import { useEffect, useState } from 'react'
import AdminOrderEditor from './AdminOrderEditor'

type Order = { id: number; order_number: string; customer_name: string; total: number; status: string; payment_status: string; payment_method: string; created_at: string; shipping_pincode: string; payu_transaction_id: string | null; refund_status: string; refund_amount: number; invoice_number: string | null; invoice_url: string | null }

export default function AdminOrdersTab() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Order | null>(null)

  useEffect(() => {
    ;(async () => {
      const res = await fetch('/api/admin/stats')
      const data = await res.json()
      if (res.ok) setOrders(data.orders || [])
      setLoading(false)
    })()
  }, [])

  const statuses = ['pending','confirmed','processing','packed','shipped','delivered','cancelled','return_requested','refunded'] as const

  async function updateStatus(id: number, status: string) {
    await fetch(`/api/admin/orders/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) })
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    setEditing(null)
  }

  if (loading) return <p className="text-gray-500">Loading…</p>

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 text-left"><th className="px-4 py-2">Order</th><th className="px-4 py-2">Customer</th><th className="px-4 py-2">Total</th><th className="px-4 py-2">Payment</th><th className="px-4 py-2">Status</th><th className="px-4 py-2">Date</th><th className="px-4 py-2">Actions</th></tr></thead>
          <tbody>{orders.map(o => (<tr key={o.id} className="border-t border-gray-50">
            <td className="px-4 py-2 font-mono text-xs">{o.order_number}</td>
            <td className="px-4 py-2">{o.customer_name}<br/><span className="text-xs text-gray-500">{o.shipping_pincode}</span></td>
            <td className="px-4 py-2">₹{o.total.toLocaleString('en-IN')}</td>
            <td className="px-4 py-2">{o.payment_method}<br/><span className="text-xs">{o.payment_status}</span></td>
            <td className="px-4 py-2"><span className="px-2 py-1 rounded-full bg-gray-100">{o.status}</span></td>
            <td className="px-4 py-2 text-xs">{new Date(o.created_at).toLocaleDateString('en-IN')}</td>
            <td className="px-4 py-2"><button onClick={() => setEditing(o)} className="text-xs underline">Edit</button></td>
          </tr>))}</tbody>
        </table>
      </div>
      {editing && <AdminOrderEditor order={editing} statuses={statuses} onClose={() => setEditing(null)} onSave={(s) => updateStatus(editing.id, s)} />}
    </div>
  )
}
