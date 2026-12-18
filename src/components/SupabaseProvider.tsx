'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/supabase/types'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const SupabaseContext = createContext<ReturnType<typeof createBrowserClient<Database>> | null>(null)

export default function SupabaseProvider({ children }: { children: React.ReactNode }) {
  const [supabase] = useState(() => {
    if (!url || !anonKey) {
      // Build-time / env-missing mode: return a no-op stub so static generation works.
      // Supabase features require env vars in production.
      const noop = {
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
      return noop
    }
    return createBrowserClient<Database>(url, anonKey, {
      auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true },
    })
  })

  return <SupabaseContext.Provider value={supabase}>{children}</SupabaseContext.Provider>
}

export function useSupabase() {
  const client = useContext(SupabaseContext)
  if (!client) throw new Error('useSupabase must be used within SupabaseProvider')
  return client
}
