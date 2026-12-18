import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/supabase/server'
import { requireAdmin } from '@/lib/server-auth'

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const isAdmin = await requireAdmin()
  if (!isAdmin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  const body = await req.json()
  const { data, error } = await supabaseAdmin.from('orders').update(body).eq('id', Number(params.id)).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}
