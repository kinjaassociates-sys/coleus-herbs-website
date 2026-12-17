import { NextResponse } from 'next/server'
import { adminAuthorized } from '@/lib/reviews/admin-auth'
import {
  adminList,
  adminGet,
  adminSetStatus,
  adminDelete,
} from '@/lib/reviews/store'
import type { ReviewStatus } from '@/lib/reviews/types'

export const dynamic = 'force-dynamic'

function isAuthed(req: Request): boolean {
  return adminAuthorized(req.headers.get('x-admin-password'))
}

function guard(req: Request) {
  if (!isAuthed(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized.' }, { status: 401 })
  }
  return null
}

// GET /api/reviews/admin?status=pending|approved|rejected|all
export async function GET(req: Request) {
  const denied = guard(req)
  if (denied) return denied

  const url = new URL(req.url)
  const statusParam = url.searchParams.get('status')
  const status: ReviewStatus | undefined =
    statusParam && ['pending', 'approved', 'rejected'].includes(statusParam)
      ? (statusParam as ReviewStatus)
      : undefined

  const reviews = await adminList(status)
  const counts = await Promise.all(
    (['pending', 'approved', 'rejected'] as ReviewStatus[]).map(async (s) => ({
      status: s,
      count: (await adminList(s)).length,
    })),
  )

  return NextResponse.json({ reviews, counts, total: reviews.length })
}

// POST /api/reviews/admin  { id, action: 'approve'|'reject'|'delete' }
export async function POST(req: Request) {
  const denied = guard(req)
  if (denied) return denied

  let body: { id?: string; action?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid body.' }, { status: 400 })
  }
  if (!body.id || !body.action) {
    return NextResponse.json(
      { ok: false, error: 'id and action are required.' },
      { status: 400 },
    )
  }

  switch (body.action) {
    case 'approve': {
      const rev = await adminSetStatus(body.id, 'approved')
      if (!rev) return NextResponse.json({ ok: false, error: 'Not found.' }, { status: 404 })
      return NextResponse.json({ ok: true, review: { ...rev, rawText: undefined } })
    }
    case 'reject': {
      const rev = await adminSetStatus(body.id, 'rejected')
      if (!rev) return NextResponse.json({ ok: false, error: 'Not found.' }, { status: 404 })
      return NextResponse.json({ ok: true, review: { ...rev, rawText: undefined } })
    }
    case 'delete': {
      const ok = await adminDelete(body.id)
      if (!ok) return NextResponse.json({ ok: false, error: 'Not found.' }, { status: 404 })
      return NextResponse.json({ ok: true })
    }
    default:
      return NextResponse.json(
        { ok: false, error: `Unknown action "${body.action}".` },
        { status: 400 },
      )
  }
}
