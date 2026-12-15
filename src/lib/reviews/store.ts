import { Redis } from '@upstash/redis'
import type {
  ReviewRecord,
  PublicReview,
  ReviewAggregate,
  ReviewStatus,
} from './types'

// ---------------------------------------------------------------------------
// Storage: Upstash Redis (REST) — one JSON blob at `coleus:reviews` holds
// every review record. The site stays SSG: reviews are read at request time
// through the /api/reviews routes, so the static pages never change.
//
// If the Upstash env vars are missing, the system degrades to an in-memory
// store (dev-only; nothing persists across restarts) so the UI and build
// still work without a database.
// ---------------------------------------------------------------------------

const STORE_KEY = 'coleus:reviews'
let memoryFallback: ReviewRecord[] = []

function client(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null
  return new Redis({ url, token })
}

export { client }

async function readAll(): Promise<ReviewRecord[]> {
  const r = client()
  if (!r) return memoryFallback
  const raw = await r.get(STORE_KEY)
  if (raw == null) return []
  try {
    return JSON.parse(raw as string) as ReviewRecord[]
  } catch {
    return []
  }
}

async function writeAll(list: ReviewRecord[]): Promise<void> {
  const r = client()
  if (!r) {
    memoryFallback = list
    return
  }
  await r.set(STORE_KEY, JSON.stringify(list))
}

// ---------------------------------------------------------------------------
// Public + aggregate queries
// ---------------------------------------------------------------------------

export async function listApproved(filter?: {
  productSlug?: string
}): Promise<PublicReview[]> {
  const all = await readAll()
  return all
    .filter(
      (x) =>
        x.status === 'approved' &&
        (!filter?.productSlug || x.productSlug === filter.productSlug),
    )
    .map(toPublic)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
}

export async function aggregate(filter?: {
  productSlug?: string
}): Promise<ReviewAggregate> {
  const approved = await listApproved(filter)
  const total = approved.length
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: approved.filter((r) => Math.round(r.rating) === stars).length,
  }))
  const average = total === 0 ? 0 : approved.reduce((s, r) => s + r.rating, 0) / total
  return { total, average: Math.round(average * 10) / 10, distribution }
}

function toPublic(r: ReviewRecord): PublicReview {
  // Only the published shape leaves the server. rawText, status and the
  // dedupe hash stay internal.
  return {
    id: r.id,
    productSlug: r.productSlug,
    productName: r.productName,
    rating: r.rating,
    text: r.text,
    summary: r.summary,
    aiPolished: r.aiPolished,
    author: r.author,
    consent: r.consent,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
  }
}

// ---------------------------------------------------------------------------
// Admin queries (used by /admin/reviews — guarded by the env secret on the
// routes; nothing here is exposed publicly).
// ---------------------------------------------------------------------------

export async function adminList(
  status?: ReviewStatus,
): Promise<ReviewRecord[]> {
  const all = await readAll()
  return all
    .filter((r) => (status ? r.status === status : true))
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
}

export async function adminGet(id: string): Promise<ReviewRecord | null> {
  const all = await readAll()
  return all.find((r) => r.id === id) ?? null
}

export async function adminSetStatus(
  id: string,
  status: ReviewStatus,
): Promise<ReviewRecord | null> {
  const all = await readAll()
  const idx = all.findIndex((r) => r.id === id)
  if (idx === -1) return null
  const now = new Date().toISOString()
  all[idx] = { ...all[idx], status, updatedAt: now }
  await writeAll(all)
  return all[idx]
}

export async function adminDelete(id: string): Promise<boolean> {
  const all = await readAll()
  const next = all.filter((r) => r.id !== id)
  if (next.length === all.length) return false
  await writeAll(next)
  return true
}

export async function appendReview(rev: ReviewRecord): Promise<void> {
  const all = await readAll()
  all.push(rev)
  await writeAll(all)
}

export async function hasDuplicate(dedupeHash: string): Promise<boolean> {
  const all = await readAll()
  return all.some((r) => r.dedupeHash === dedupeHash)
}

export function isMemoryStore(): boolean {
  // True when running on the dev in-memory fallback (no Upstash configured).
  return client() === null
}
