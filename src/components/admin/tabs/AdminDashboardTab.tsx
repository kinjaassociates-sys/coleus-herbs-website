'use client'

import { useEffect, useState } from 'react'

type Stat = { totalOrders: number; revenue: number; pending: number; customers: number }
type Order = { id: number; order_number: string; customer_name: string; total: number; status: string; payment_status: string; created_at: string }

export default function AdminDashboardTab() {
  const [stats, setStats] = useState<Stat | null>(null)
  const [recent, setRecent] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      const res = await fetch('/api/admin/stats')
      const data = await res.json()
      if (res.ok) { setStats(data.stats); setRecent(data.orders?.slice(0, 10) || []) }
      setLoading(false)
    })()
  }, [])

  if (loading) return <p className="text-gray-500">Loading…</p>

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', value: stats?.totalOrders ?? 0 },
          { label: 'Revenue', value: `₹${(stats?.revenue || 0).toLocaleString('en-IN')}` },
          { label: 'Pending', value: stats?.pending ?? 0 },
          { label: 'Customers', value: stats?.customers ?? 0 },
        ].map(s => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-2xl p-5">
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <h3 className="font-semibold px-6 py-4 border-b border-gray-100">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 text-left"><th className="px-6 py-2">Order</th><th className="px-6 py-2">Customer</th><th className="px-6 py-2">Total</th><th className="px-6 py-2">Status</th><th className="px-6 py-2">Date</th></tr></thead>
            <tbody>{recent.map(o => (<tr key={o.id} className="border-t border-gray-50"><td className="px-6 py-2 font-mono text-xs">{o.order_number}</td><td className="px-6 py-2">{o.customer_name}</td><td className="px-6 py-2">₹{o.total.toLocaleString('en-IN')}</td><td className="px-6 py-2"><span className="px-2 py-1 rounded-full bg-gray-100">{o.status}</span></td><td className="px-6 py-2 text-gray-500">{new Date(o.created_at).toLocaleDateString('en-IN')}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
