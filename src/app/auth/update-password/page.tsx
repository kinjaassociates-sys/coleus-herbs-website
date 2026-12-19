'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/supabase/client'
import { useRouter } from 'next/navigation'

export default function UpdatePasswordPage() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const router = useRouter()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return }
    if (password !== confirm) { setError('Passwords do not match.'); return }
    setError('')
    const { error } = await supabase.auth.updateUser({ password })
    if (error) { setError(error.message); return }
    setDone(true)
    setTimeout(() => router.push('/'), 2000)
  }

  return (
    <div className="max-w-md mx-auto mt-20 px-4">
      <h1 className="text-2xl font-serif font-semibold mb-4">Set new password</h1>
      {done ? <p className="text-green-600">Password updated. Redirecting…</p> : (
        <form onSubmit={submit} className="space-y-3">
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="New password" required minLength={8} className="w-full px-4 py-3 border rounded-xl text-sm" />
          <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Confirm password" required minLength={8} className="w-full px-4 py-3 border rounded-xl text-sm" />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="w-full bg-gray-900 text-white rounded-full py-3 text-sm font-semibold">Update password</button>
        </form>
      )}
    </div>
  )
}
