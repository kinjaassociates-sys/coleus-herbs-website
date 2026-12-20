import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { supabaseAdmin } from '@/supabase/server'

export async function GET(req: Request) {
  const searchParams = new URL(req.url).searchParams
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type') as 'email' | 'magiclink' | 'recovery' | null
  const next = searchParams.get('next') || '/'

  if (!token_hash || !type) return NextResponse.redirect(new URL(next, req.url))

  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll(cookiesToSet) { cookiesToSet.forEach(({ name, value, options }) => cookieStore.set({ name, value, ...options })) } } }
  )

  const { error } = await supabase.auth.verifyOtp({ token_hash, type })
  if (error) {
    const errorMessage = encodeURIComponent(error.message || 'The link has expired or is invalid.')
    return NextResponse.redirect(new URL(`/?auth_error=${errorMessage}`, req.url))
  }

  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    const { data: existing } = await supabaseAdmin.from('profiles').select('id').eq('id', user.id).single()
    if (!existing) {
      await supabaseAdmin.from('profiles').insert({ id: user.id, email: user.email!, name: user.user_metadata?.name || 'Customer', role: 'customer' })
    }
  }

  return NextResponse.redirect(new URL(next, req.url))
}

export async function POST(req: Request) {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll(cookiesToSet) { cookiesToSet.forEach(({ name, value, options }) => cookieStore.set({ name, value, ...options })) } } }
  )
  await supabase.auth.signOut()
  return NextResponse.redirect(new URL('/', req.url))
}
