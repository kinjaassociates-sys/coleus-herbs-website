import { NextResponse } from 'next/server'
import { adminAuthorized } from '@/lib/reviews/admin-auth'

export const dynamic = 'force-dynamic'

// POST /api/reviews/admin/check  { password }
// The admin page (a client component) calls this first. On success the
// client keeps the token in memory and sends it as the `x-admin-password`
// header on every subsequent admin API call. Nothing is stored in a
// cookie; a page reload re-prompts for the password on purpose.
export async function POST(req: Request) {
  let body: { password?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid body.' }, { status: 400 })
  }

  const configured = !!process.env.REVIEW_ADMIN_TOKEN
  const authorized = adminAuthorized(body.password ?? '')
  return NextResponse.json({ ok: authorized, configured })
}
