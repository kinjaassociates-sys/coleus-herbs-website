import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/supabase/server'
import { requireAdmin } from '@/lib/server-auth'

export async function GET() {
  const isAdmin = await requireAdmin()
  if (!isAdmin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const db = getSupabaseAdmin() as any
  const [{ data: orders }, { data: items }, { data: products }, { data: customers }] = await Promise.all([
    db.from('orders').select('*').order('created_at', { ascending: false }).limit(100),
    db.from('order_items').select('*'),
    db.from('products').select('*'),
    db.from('profiles').select('*').order('created_at', { ascending: false }),
  ])

  const revenue = (orders || []).filter((o: any) => o.payment_status === 'paid').reduce((s: number, o: any) => s + (o.total || 0), 0)
  const pending = (orders || []).filter((o: any) => o.status === 'pending').length

  return NextResponse.json({ orders: orders || [], items: items || [], products: products || [], customers: customers || [], stats: { totalOrders: orders?.length || 0, revenue, pending, customers: customers?.length || 0 } })
}
