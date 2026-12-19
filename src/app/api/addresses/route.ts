import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/supabase/server'
import { getServerUser } from '@/lib/server-auth'

export async function GET() {
  const user = await getServerUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { data } = await supabaseAdmin.from('addresses').select('*').eq('user_id', user.id).order('is_default', { ascending: false })
  return NextResponse.json(data || [])
}

export async function POST(req: Request) {
  const user = await getServerUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const { data, error } = await supabaseAdmin.from('addresses').insert({ ...body, user_id: user.id }).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}
