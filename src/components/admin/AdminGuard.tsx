'use client'

import { useEffect, useState } from 'react'
import { useSupabase } from '@/components/SupabaseProvider'
import { useRouter } from 'next/navigation'

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const supabase = useSupabase()
  const router = useRouter()
  const [ok, setOk] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (!session?.user) { router.replace('/'); return }
        const db = supabase as any
        const { data: profile } = await db.from('profiles').select('role').eq('id', session.user.id).single()
        if (!profile || profile.role !== 'admin') { router.replace('/'); return }
        if (active) { setOk(true); setChecking(false) }
      } catch {
        router.replace('/')
      }
    })()
    return () => { active = false }
  }, [router, supabase])

  if (checking) return <div className="text-center py-20 text-gray-500">Checking access…</div>
  return ok ? <>{children}</> : null
}
