import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/supabase/server'
import { requireAdmin } from '@/lib/server-auth'

export async function GET() {
  const isAdmin = await requireAdmin()
  if (!isAdmin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const [{ data: orders }, { data: items }, { data: products }, { data: customers }] = await Promise.all([
    supabaseAdmin.from('orders').select('*').order('created_at', { ascending: false }).limit(100),
    supabaseAdmin.from('order_items').select('*'),
    supabaseAdmin.from('products').select('*'),
    supabaseAdmin.from('profiles').select('*').order('created_at', { ascending: false }),
  ])

  const revenue = (orders || []).filter(o => o.payment_status === 'paid').reduce((s, o) => s + o.total, 0)
  const pending = (orders || []).filter(o => o.status === 'pending').length

  return NextResponse.json({ orders: orders || [], items: items || [], products: products || [], customers: customers || [], stats: { totalOrders: orders?.length || 0, revenue, pending, customers: customers?.length || 0 } })
}
