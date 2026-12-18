import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/supabase/server'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type') as 'email' | 'magiclink' | 'recovery' | null
  const next = searchParams.get('next') || '/'

  if (!token_hash || !type) return NextResponse.redirect(new URL(next, req.url))

  const cookieStore = cookies()
  const supabase = createRouteHandlerClient({ cookies: () => cookieStore })

  const { error } = await supabase.auth.verifyOtp({ token_hash, type })
  if (error) return NextResponse.redirect(new URL(next, req.url))

  // Ensure profile row exists after email confirmation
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
  const supabase = createRouteHandlerClient({ cookies: () => cookieStore })
  await supabase.auth.signOut()
  return NextResponse.redirect(new URL('/', req.url))
}
