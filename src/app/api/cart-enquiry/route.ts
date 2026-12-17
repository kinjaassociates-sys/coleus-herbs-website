import { NextResponse } from 'next/server'
import { createHash, randomUUID } from 'crypto'
import { Redis } from '@upstash/redis'
import { getProductBySlug } from '@/lib/products'

// ---------------------------------------------------------------------------
// Cart enquiry (no payment gateway — Coleus is an enquiry-based brand).
//
// A shopper collects items in the cart, then submits this form. We store the
// enquiry in Upstash Redis (same pattern as reviews/newsletter) so the team
// can pick it up. Falls back to an in-memory list in dev when the Upstash
// env vars are absent. Nothing here invents prices, COD terms or business
// info — the payload is purely the shopper's own inputs plus their cart.
// ---------------------------------------------------------------------------

interface CartLine {
  slug?: string
  size?: string
  qty?: number
}

interface EnquiryRecord {
  id: string
  dedupeHash: string
  lines: { slug: string; size?: string; qty: number; name: string }[]
  total: number
  customer: {
    name: string
    email: string
    phone?: string
    country?: string
    note?: string
  }
  status: 'pending' | 'handled'
  createdAt: string
}

const STORE_KEY = 'coleus:cart-enquiry'
let memoryFallback: EnquiryRecord[] = []

function client(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null
  return new Redis({ url, token })
}

async function readAll(): Promise<EnquiryRecord[]> {
  const r = client()
  if (!r) return memoryFallback
  const raw = await r.get(STORE_KEY)
  if (raw == null) return []
  try {
    return JSON.parse(raw as string) as EnquiryRecord[]
  } catch {
    return []
  }
}

async function writeAll(list: EnquiryRecord[]): Promise<void> {
  const r = client()
  if (!r) {
    memoryFallback = list
    return
  }
  await r.set(STORE_KEY, JSON.stringify(list))
}

// ---------------------------------------------------------------------------
// GET — admin listing (guarded by REVIEW_ADMIN_TOKEN, same as reviews admin).
// ---------------------------------------------------------------------------
export async function GET(req: Request) {
  const token = process.env.REVIEW_ADMIN_TOKEN
  if (!token || req.headers.get('x-admin-token') !== token) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 })
  }
  const all = await readAll()
  return NextResponse.json({ ok: true, count: all.length, records: all })
}

// ---------------------------------------------------------------------------
// POST — new enquiry.
// ---------------------------------------------------------------------------
export async function POST(req: Request) {
  let body: { lines?: CartLine[]; customer?: Record<string, unknown> }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const rawLines = Array.isArray(body.lines) ? body.lines : []
  // Map only real, known products — drop unknown slugs quietly (client-side
  // already validates, this is the belt-and-braces guard).
  const lines: EnquiryRecord['lines'] = []
  for (const line of rawLines) {
    const product = getProductBySlug(String(line.slug ?? ''))
    if (!product) continue
    const qty = Math.max(1, Math.min(1000, Number(line.qty) || 1))
    lines.push({
      slug: product.slug,
      size: line.size || product.pricing?.size,
      qty,
      name: product.name,
    })
  }

  if (lines.length === 0) {
    return NextResponse.json(
      { ok: false, error: 'Please add at least one product to your enquiry.' },
      { status: 400 },
    )
  }

  const name = String(body.customer?.name ?? '').trim().slice(0, 120)
  const email = String(body.customer?.email ?? '').trim().toLowerCase().slice(0, 254)
  const phone = String(body.customer?.phone ?? '').trim().slice(0, 30) || undefined
  const country = String(body.customer?.country ?? '').trim().slice(0, 60) || undefined
  const note = String(body.customer?.note ?? '').trim().slice(0, 1500) || undefined

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 },
    )
  }

  // Dedupe within 5 minutes so an accidental double-submit doesn't create two
  // identical enquiries.
  const dedupeHash = createHash('sha256')
    .update(`${email}|${lines.map((l) => `${l.slug}:${l.size}:${l.qty}`).join('|')}`)
    .digest('hex')

  const now = Date.now()
  const existing = await readAll()
  const dup = existing.find(
    (r) =>
      r.dedupeHash === dedupeHash && now - new Date(r.createdAt).getTime() < 5 * 60 * 1000,
  )
  if (dup) {
    return NextResponse.json({
      ok: true,
      alreadySubmitted: true,
      message: 'We already received this enquiry just now — no need to send it again.',
    })
  }

  const total = lines.reduce((sum, l) => {
    const p = getProductBySlug(l.slug)
    if (!p) return sum
    // Use the size-specific price if we have one, else the headline retail price.
    const unit = p.bulkPrices?.find((b) => b.size === l.size)?.pricePerKg ?? p.pricing?.price ?? 0
    return sum + unit * l.qty
  }, 0)

  const record: EnquiryRecord = {
    id: randomUUID(),
    dedupeHash,
    lines,
    total,
    customer: { name, email, phone, country, note },
    status: 'pending',
    createdAt: new Date(now).toISOString(),
  }

  existing.push(record)
  await writeAll(existing)

  return NextResponse.json({
    ok: true,
    message:
      'Thank you for your enquiry! Our team will be in touch to confirm the details, current stock and pricing. A confirmation has been logged for our records.',
  })
}
