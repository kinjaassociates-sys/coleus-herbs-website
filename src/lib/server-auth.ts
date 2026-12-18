/**
 * getServerUser — extracts the authenticated user from server-side requests.
 * Used in API routes and server components.
 */
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

export async function getServerUser() {
  try {
    const cookieStore = cookies()
    const supabase = createRouteHandlerClient({ cookies: () => cookieStore })
    const { data: { session } } = await supabase.auth.getSession()
    return session?.user || null
  } catch {
    return null
  }
}

export async function getServerProfile() {
  const user = await getServerUser()
  if (!user) return null
  const { createClient } = await import('@supabase/supabase-js')
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
  return data
}

export function requireAdmin() {
  return getServerProfile().then(p => {
    if (!p || p.role !== 'admin') return false
    return true
  })
}
