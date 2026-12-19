'use client'

import { useState } from 'react'

type Order = { id: number; order_number: string; customer_name: string; total: number; status: string; payment_status: string; payment_method: string; created_at: string; shipping_pincode: string }

const statuses = ['pending','confirmed','processing','packed','shipped','delivered','cancelled','return_requested','refunded'] as const

export default function AdminOrderEditor({ order, statuses: st, onClose, onSave }: { order: Order; statuses: typeof statuses; onClose: () => void; onSave: (s: string) => void }) {
  const [status, setStatus] = useState(order.status)

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-6" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-semibold mb-4">Update Order {order.order_number}</h3>
        <label className="block text-xs font-semibold text-gray-500 mb-1">Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm mb-4">
          {st.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <div className="flex gap-2">
          <button onClick={() => onSave(status)} className="px-5 py-2 bg-gray-900 text-white rounded-full text-sm font-semibold">Save</button>
          <button onClick={onClose} className="px-5 py-2 border rounded-full text-sm">Cancel</button>
        </div>
      </div>
    </div>
  )
}
