'use client'

import { useCallback, useEffect, useState } from 'react'
import type { PublicReview, ReviewAggregate } from '@/lib/reviews/types'

export interface ReviewsResponse {
  reviews: PublicReview[]
  aggregate: ReviewAggregate
  totalApproved: number
}

export function useReviews(
  productSlug?: string,
  limit = 10,
) {
  const [data, setData] = useState<ReviewsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({ limit: String(limit) })
      if (productSlug) params.set('productSlug', productSlug)
      const res = await fetch(`/api/reviews?${params.toString()}`, {
        cache: 'no-store',
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = (await res.json()) as ReviewsResponse
      setData(json)
    } catch {
      // Never crash the page over a review-widget failure.
      setError('Reviews are temporarily unavailable.')
    } finally {
      setLoading(false)
    }
  }, [productSlug, limit])

  useEffect(() => {
    reload()
  }, [reload])

  return { data, loading, error, reload }
}
