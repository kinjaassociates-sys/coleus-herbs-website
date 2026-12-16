'use client'

import { useCallback, useEffect, useState } from 'react'
import type { ReviewRecord } from '@/lib/reviews/types'

type Tab = 'pending' | 'approved' | 'rejected' | 'all'

interface Counts {
  status: string
  count: number
}

// Admin review-approval console.
// - No cookie: the password is kept in memory only for the session; a page
//   reload re-locks the console.
// - Every action is re-authorized server-side via the x-admin-password header.
// - "Raw vs. published" comparison shows exactly what the AI step changed, so
//   an approver can confirm the customer's meaning was preserved.
export default function AdminReviewsClient() {
  const [unlocked, setUnlocked] = useState(false)
  const [configured, setConfigured] = useState<boolean | null>(null)
  const [password, setPassword] = useState('')
  const [checking, setChecking] = useState(false)

  const [tab, setTab] = useState<Tab>('pending')
  const [reviews, setReviews] = useState<ReviewRecord[]>([])
  const [counts, setCounts] = useState<Counts[]>([])
  const [loading, setLoading] = useState(false)
  const [actingId, setActingId] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setLoading(true)
    try {
      const status = tab === 'all' ? undefined : tab
      const qs = status ? `?status=${status}` : ''
      const res = await fetch(`/api/reviews/admin${qs}`, {
        headers: { 'x-admin-password': password },
        cache: 'no-store',
      })
      if (res.status === 401) {
        setUnlocked(false)
        return
      }
      const json = (await res.json()) as {
        reviews: ReviewRecord[]
        counts: Counts[]
      }
      setReviews(json.reviews)
      setCounts(json.counts)
    } finally {
      setLoading(false)
    }
  }, [tab, password])

  useEffect(() => {
    if (unlocked) reload()
  }, [unlocked, reload])

  const tryUnlock = async () => {
    setChecking(true)
    try {
      const res = await fetch('/api/reviews/admin/check', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const json = (await res.json()) as { ok: boolean; configured: boolean }
      setConfigured(json.configured)
      if (json.ok) setUnlocked(true)
    } catch {
      setConfigured(null)
    } finally {
      setChecking(false)
    }
  }

  const act = async (id: string, action: 'approve' | 'reject' | 'delete') => {
    setActingId(id)
    try {
      await fetch('/api/reviews/admin', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({ id, action }),
      })
      await reload()
    } finally {
      setActingId(null)
    }
  }

  // ---- Locked view -------------------------------------------------------
  if (!unlocked) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="card p-8 md:p-10 w-full max-w-md">
          <h1 className="text-2xl font-serif font-bold text-gray-900 mb-1">
            Admin · Review Approval
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            Enter the admin token to manage customer reviews. The token is configured
            server-side ({'REVIEW_ADMIN_TOKEN'}); it is held in memory only for this session.
          </p>

          {configured === false && (
            <div className="mb-4 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3">
              Admin token is not configured on this deployment yet. Set the{' '}
              <code className="font-mono">REVIEW_ADMIN_TOKEN</code> environment variable,
              then reload.
            </div>
          )}

          <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="admin-token">
            Admin Token
          </label>
          <input
            id="admin-token"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && tryUnlock()}
            className="input-field mb-4"
            placeholder="••••••••"
            autoComplete="off"
          />
          <button
            onClick={tryUnlock}
            disabled={checking || !password}
            className="btn-primary w-full disabled:opacity-50"
          >
            {checking ? 'Checking…' : 'Unlock'}
          </button>
        </div>
      </main>
    )
  }

  // ---- Console -----------------------------------------------------------
  const countFor = (s: string) => counts.find((c) => c.status === s)?.count ?? 0
  const tabs: { key: Tab; label: string; count?: number }[] = [
    { key: 'pending', label: 'Pending', count: countFor('pending') },
    { key: 'approved', label: 'Approved', count: countFor('approved') },
    { key: 'rejected', label: 'Rejected', count: countFor('rejected') },
    { key: 'all', label: 'All' },
  ]

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Review Approval</h1>
            <p className="text-xs text-gray-500">
              Approve genuine customer reviews before they publish.
            </p>
          </div>
          <button
            onClick={() => {
              setUnlocked(false)
              setPassword('')
            }}
            className="text-sm text-gray-500 hover:text-gray-700 font-medium"
          >
            Lock
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                tab === t.key
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-primary-400'
              }`}
            >
              {t.label}
              {typeof t.count === 'number' && (
                <span
                  className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                    tab === t.key ? 'bg-white/20' : 'bg-gray-100'
                  }`}
                >
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-400">Loading…</div>
        ) : reviews.length === 0 ? (
          <div className="py-16 text-center text-gray-500">No {tab === 'all' ? '' : tab + ' '}reviews.</div>
        ) : (
          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r.id} className="card p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                  <span className="font-semibold text-gray-900">{r.author.name}</span>
                  {r.author.company && (
                    <span className="text-sm text-gray-500">· {r.author.company}</span>
                  )}
                  <span className="text-xs font-medium text-primary-700 bg-primary-50 px-2 py-0.5 rounded-full">
                    {r.productName}
                  </span>
                  <span className="text-amber-500 text-sm" aria-label={`${r.rating} stars`}>
                    {'★'.repeat(r.rating)}
                    <span className="text-gray-300">{'★'.repeat(5 - r.rating)}</span>
                  </span>
                  <span className="ml-auto text-xs text-gray-400">
                    {new Date(r.createdAt).toLocaleString('en-IN')}
                  </span>
                </div>

                <dl className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-gray-50 p-3">
                    <dt className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      Customer's original
                    </dt>
                    <dd className="text-gray-700 whitespace-pre-line">{r.rawText}</dd>
                  </div>
                  <div
                    className={`rounded-lg p-3 ${
                      r.aiPolished ? 'bg-primary-50' : 'bg-gray-50'
                    }`}
                  >
                    <dt className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      {r.aiPolished ? 'Published (AI-polished)' : 'Published (as written)'}
                    </dt>
                    <dd className="text-gray-700 whitespace-pre-line">{r.text}</dd>
                    {r.summary && (
                      <dd className="mt-2 text-xs text-gray-500 italic">Summary: {r.summary}</dd>
                    )}
                  </div>
                </dl>

                <div className="flex flex-wrap gap-2 mt-4">
                  {r.status !== 'approved' && (
                    <button
                      onClick={() => act(r.id, 'approve')}
                      disabled={actingId === r.id}
                      className="px-3 py-1.5 text-sm font-medium rounded-lg bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50"
                    >
                      Approve
                    </button>
                  )}
                  {r.status !== 'rejected' && (
                    <button
                      onClick={() => act(r.id, 'reject')}
                      disabled={actingId === r.id}
                      className="px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50"
                    >
                      Reject
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (confirm('Delete this review permanently? This cannot be undone.')) {
                        act(r.id, 'delete')
                      }
                    }}
                    disabled={actingId === r.id}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-50 ml-auto"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
