/**
 * Supabase client — browser/client components.
 * Uses the anon public key; never expose the service_role key here.
 */
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/supabase/types'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

function createStub() {
  return {
    auth: {
      getSession: async () => ({ data: { session: null } }),
      signUp: async () => ({ data: null, error: { message: 'Supabase not configured.' } }),
      signInWithPassword: async () => ({ data: null, error: { message: 'Supabase not configured.' } }),
      resetPasswordForEmail: async () => ({ error: { message: 'Supabase not configured.' } }),
      signOut: async () => {},
    },
    from: () => ({
      select: () => ({ eq: () => ({ single: async () => ({ data: null }) }) }),
      insert: () => ({ select: () => ({ single: async () => ({ data: null }) }) }),
      update: () => ({ eq: () => ({ select: () => ({ single: async () => ({ data: null }) }) }) }),
      delete: () => ({ eq: () => ({ single: async () => ({ data: null }) }) }),
    }),
  } as any
}

export const supabase = url && anonKey
  ? createClient<Database>(url, anonKey, {
      auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true },
    })
  : createStub()

export type { Database }
