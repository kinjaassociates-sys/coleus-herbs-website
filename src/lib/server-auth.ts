/**
 * getServerUser — extracts the authenticated user from server-side requests.
 * Used in API routes and server components.
 */
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function getServerUser() {
  try {
    const cookieStore = cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { cookies: { getAll() { return cookieStore.getAll() }, setAll(cookiesToSet) { cookiesToSet.forEach(({ name, value, options }) => cookieStore.set({ name, value, ...options })) } } }
    )
    const { data: { session } } = await supabase.auth.getSession()
    return session?.user || null
  } catch {
    return null
  }
}

export async function getServerProfile() {
  const user = await getServerUser()
  if (!user) return null
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll(cookiesToSet) { cookiesToSet.forEach(({ name, value, options }) => cookieStore.set({ name, value, ...options })) } } }
  )
  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
  return data
}

export async function requireAdmin() {
  const profile = await getServerProfile()
  if (!profile || profile.role !== 'admin') return false
  return true
}
