/**
 * Supabase server client — use ONLY in server components and API routes.
 * Requires NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY env vars.
 * Never import this file from a client component.
 */
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/supabase/types'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

let _supabaseAdmin: ReturnType<typeof createClient<Database>> | null = null

export function getSupabaseAdmin() {
  if (!url || !serviceRoleKey) {
    // Return a no-op client so the build does not crash when env vars are absent.
    // Routes that actually need the DB should return 500 with a clear message.
    return createClient('http://localhost', 'public-anon-key', {
      auth: { autoRefreshToken: false, persistSession: false },
    }) as any
  }
  if (!_supabaseAdmin) {
    _supabaseAdmin = createClient<Database>(url, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  }
  return _supabaseAdmin
}

// Backwards-compatible named export (may be a dummy when env vars are missing).
export const supabaseAdmin = getSupabaseAdmin()
