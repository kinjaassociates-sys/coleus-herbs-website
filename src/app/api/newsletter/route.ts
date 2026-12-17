import { NextResponse } from 'next/server'
import { Redis } from '@upstash/redis'

// ---------------------------------------------------------------------------
// Newsletter signups — stored as a JSON array at `coleus:newsletter` in
// Upstash Redis when configured, else an in-memory fallback (dev). Same
// graceful-degradation pattern as the review store, so the site builds and
// runs with no external dependency. Subscribers are deduped by email (the
// newsletter is opt-in; one record per address).
// ---------------------------------------------------------------------------

const STORE_KEY = 'coleus:newsletter'
const MEMORY_FALLBACK: { email: string; subscribedAt: string }[] = []

function client(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null
  return new Redis({ url, token })
}

function normalizeEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase()
  // Keep it forgiving but valid enough to be a real address.
  if (!email || email.length < 5 || email.length > 254) return null
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null
  return email
}

async function readAll(): Promise<{ email: string; subscribedAt: string }[]> {
  const r = client()
  if (!r) return MEMORY_FALLBACK
  const raw = await r.get(STORE_KEY)
  if (raw == null) return []
  try {
    return JSON.parse(raw as string)
  } catch {
    return []
  }
}

async function writeAll(list: { email: string; subscribedAt: string }[]): Promise<void> {
  const r = client()
  if (!r) {
    MEMORY_FALLBACK.length = 0
    MEMORY_FALLBACK.push(...list)
    return
  }
  await r.set(STORE_KEY, JSON.stringify(list))
}

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const email = normalizeEmail(String(body.email ?? ''))
  if (!email) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 },
    )
  }

  const list = await readAll()
  if (list.some((e) => e.email === email)) {
    return NextResponse.json({
      ok: true,
      alreadySubscribed: true,
      message: 'You are already on our list — thank you!',
    })
  }

  list.push({ email, subscribedAt: new Date().toISOString() })
  await writeAll(list)

  return NextResponse.json({
    ok: true,
    message: 'Welcome aboard! You will hear from us with new products, recipes and offers.',
  })
}
