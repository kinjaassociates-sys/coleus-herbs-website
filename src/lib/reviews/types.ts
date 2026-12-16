// Types shared across the customer review system.
//
// Genuine-feedback-only rule (site-wide policy): every stored review must be
// real customer text. The AI polishing step is strictly grammar/format
// correction plus a short summary — it must never add claims, change the
// customer's meaning, or invent content. If the AI step fails or no API key
// is configured, the original text publishes as-is.

export type ReviewStatus = 'pending' | 'approved' | 'rejected'

export interface ReviewRecord {
  id: string
  // 'general' or a product slug from src/lib/products.ts
  productSlug: string
  productName: string
  rating: number // 1–5
  rawText: string // exactly what the customer wrote
  text: string // published text (polished if AI step ran, else raw)
  summary?: string // 1–2 sentence AI summary (never invented)
  aiPolished: boolean
  author: {
    name: string
    company?: string
  }
  consent: boolean // customer confirmed their identity + consent to publication
  status: ReviewStatus
  createdAt: string // ISO
  updatedAt: string // ISO
  // Stable hash of (email + raw content) for one-review-per-customer dedupe.
  dedupeHash?: string
}

export interface PublicReview extends Omit<
  ReviewRecord,
  'status' | 'dedupeHash' | 'rawText'
> {}

export interface ReviewAggregate {
  total: number
  average: number
  distribution: { stars: number; count: number }[]
}

export interface ProductOption {
  slug: string
  name: string
}

export interface SubmitReviewInput {
  name: string
  company?: string
  productSlug: string
  productName?: string
  rating: number
  text: string
  consent: boolean
}

export type SubmitResult =
  | { ok: true; message: string }
  | { ok: false; error: string }

export interface AdminListedReview extends ReviewRecord {
  aiSummary?: string
}
