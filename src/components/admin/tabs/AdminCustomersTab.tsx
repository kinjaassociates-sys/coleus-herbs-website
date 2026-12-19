'use client'

import { useEffect, useState } from 'react'
import { useSupabase } from '@/components/SupabaseProvider'

export default function AdminCustomersTab() {
  const supabase = useSupabase()
  const db = supabase as any
  const [customers, setCustomers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      const { data } = await db.from('profiles').select('*').order('created_at', { ascending: false })
      setCustomers(data || [])
      setLoading(false)
    })()
  }, [])

  if (loading) return <p className="text-gray-500">Loading…</p>

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="bg-gray-50 text-left"><th className="px-4 py-2">Name</th><th className="px-4 py-2">Email</th><th className="px-4 py-2">Phone</th><th className="px-4 py-2">Role</th><th className="px-4 py-2">Joined</th></tr></thead>
        <tbody>{customers.map(c => (<tr key={c.id} className="border-t border-gray-50"><td className="px-4 py-2">{c.name}</td><td className="px-4 py-2">{c.email}</td><td className="px-4 py-2">{c.phone}</td><td className="px-4 py-2">{c.role}</td><td className="px-4 py-2 text-xs">{new Date(c.created_at).toLocaleDateString('en-IN')}</td></tr>))}</tbody>
      </table>
    </div>
  )
}
