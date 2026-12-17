import { NextResponse } from 'next/server'
import { createHash, randomUUID } from 'crypto'
import { products } from '@/lib/products'
import { listApproved, aggregate, appendReview, hasDuplicate, client } from '@/lib/reviews/store'
import { polishReview } from '@/lib/reviews/polish'
import type { ReviewRecord } from '@/lib/reviews/types'

export const dynamic = 'force-dynamic'

const VALID_SLUGS = new Set(products.map((p) => p.slug))

function dedupeHash(productSlug: string, rating: number, text: string): string {
  return createHash('sha256')
    .update(`${productSlug}|${rating}|${text.trim().toLowerCase().replace(/\s+/g, ' ')}`)
    .digest('hex')
}

// ---------------------------------------------------------------------------
// GET /api/reviews — public: approved reviews + live aggregate.
//   ?productSlug=neem-powder   → only that product
//   ?productSlug=general|all   → all products (default)
//   ?limit=6&offset=0          → pagination
// ---------------------------------------------------------------------------
export async function GET(req: Request) {
  const url = new URL(req.url)
  const productSlug = url.searchParams.get('productSlug')
  const filter = productSlug && VALID_SLUGS.has(productSlug) ? productSlug : undefined

  const limitParam = parseInt(url.searchParams.get('limit') ?? '', 10)
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 200

  let reviews = await listApproved(filter ? { productSlug: filter } : undefined)
  const aggregateData = await aggregate(filter ? { productSlug: filter } : undefined)
  const totalApproved = reviews.length
  const offset = parseInt(url.searchParams.get('offset') ?? '0', 10) || 0
  reviews = reviews.slice(offset, offset + limit)

  // Per-slug aggregates — lets a catalog of cards show each product's real
  // rating (only when it has at least one approved review; never invented).
  const bySlug: Record<string, { average: number; total: number }> = {}
  if (!filter) {
    for (const p of products) {
      const a = await aggregate({ productSlug: p.slug })
      if (a.total > 0) bySlug[p.slug] = { average: a.average, total: a.total }
    }
  }

  return NextResponse.json({
    reviews,
    aggregate: aggregateData,
    totalApproved,
    bySlug,
  })
}

// ---------------------------------------------------------------------------
// POST /api/reviews — customer submission. Always lands as `pending`;
// an admin approves it in /admin/reviews before it is ever published.
// AI polishing runs here (server-side) and never invents content.
// ---------------------------------------------------------------------------
export async function POST(req: Request) {
  // Per-IP rate limit (only when Upstash is configured; otherwise skip).
  const r = client()
  if (r) {
    const ip =
      (req.headers.get('x-forwarded-for') ?? '').split(',')[0]?.trim() || 'unknown'
    const bucket = `coleus:rl:${ip}:${Math.floor(Date.now() / 3600_000)}`
    const count = await r.incr(bucket)
    if (count === 1) await r.expire(bucket, 3600)
    if (count > 5) {
      return NextResponse.json(
        { ok: false, error: 'Too many submissions. Please try again later.' },
        { status: 429 },
      )
    }
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const name = String(body.name ?? '').trim().slice(0, 80)
  const company = (body.company ? String(body.company).trim() : '').slice(0, 80) || undefined
  const productSlug = String(body.productSlug ?? '').trim()
  const ratingRaw = Number(body.rating)
  const text = String(body.text ?? '').trim()
  const consent = body.consent === true

  if (!name || name.length < 2) {
    return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 })
  }
  if (!VALID_SLUGS.has(productSlug)) {
    return NextResponse.json(
      { ok: false, error: 'Please choose a valid product.' },
      { status: 400 },
    )
  }
  if (![1, 2, 3, 4, 5].includes(ratingRaw)) {
    return NextResponse.json(
      { ok: false, error: 'Please select a star rating (1–5).' },
      { status: 400 },
    )
  }
  if (text.length < 20) {
    return NextResponse.json(
      { ok: false, error: 'Please write at least 20 characters of feedback.' },
      { status: 400 },
    )
  }
  if (text.length > 2000) {
    return NextResponse.json(
      { ok: false, error: 'Feedback is limited to 2,000 characters.' },
      { status: 400 },
    )
  }
  // Genuine-consent gate: the customer must confirm their identity and
  // consent to publication. No checkbox, no publish.
  if (!consent) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Please confirm that the information is accurate and you consent to your review being published.',
      },
      { status: 400 },
    )
  }

  const product = products.find((p) => p.slug === productSlug)!
  const hash = dedupeHash(productSlug, ratingRaw, text)
  if (await hasDuplicate(hash)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'This exact review has already been submitted for this product.',
      },
      { status: 409 },
    )
  }

  // AI polish: grammar/format/summary only. Falls back to the customer's
  // own words on any failure — never a fabricated review.
  const { text: polishedText, summary, polished } = await polishReview(text, ratingRaw)

  const now = new Date().toISOString()
  const record: ReviewRecord = {
    id: randomUUID(),
    productSlug,
    productName: product.name,
    rating: ratingRaw,
    rawText: text,
    text: polishedText,
    summary,
    aiPolished: polished,
    author: { name, company },
    consent: true,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
    dedupeHash: hash,
  }

  await appendReview(record)

  return NextResponse.json({
    ok: true,
    message:
      'Thank you! Your review has been received and is awaiting our approval. It will appear on the site once approved.',
  })
}
