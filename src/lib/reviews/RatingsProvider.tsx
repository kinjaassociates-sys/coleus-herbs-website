'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { RatingInfo } from '@/components/luxury/StarRating'

interface RatingsContextValue {
  /** Product slug → live approved-rating aggregate. Empty when no reviews yet. */
  ratingsBySlug: Record<string, RatingInfo>
  ratingFor: (slug: string) => RatingInfo | null
  loading: boolean
}

const RatingsContext = createContext<RatingsContextValue | null>(null)

/**
 * Loads /api/reviews once per session and exposes the per-slug rating map.
 *
 * - Only products with at least one approved review show a rating on cards —
 *   the "no fake ratings" rule: an empty map means no stars rendered, not
 *   invented 5s.
 * - Fetch failure is silent: cards simply render no stars rather than crashing
 *   or showing a broken placeholder.
 */
export function RatingsProvider({ children }: { children: ReactNode }) {
  const [ratingsBySlug, setRatings] = useState<Record<string, RatingInfo>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch('/api/reviews', { cache: 'no-store' })
        if (!res.ok) return
        const json = await res.json()
        const map: Record<string, RatingInfo> = (json.bySlug ?? {}) as Record<
          string,
          RatingInfo
        >
        if (!cancelled) setRatings(map)
      } catch {
        /* leave empty */
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo<RatingsContextValue>(
    () => ({
      ratingsBySlug,
      ratingFor: (slug: string) => ratingsBySlug[slug] ?? null,
      loading,
    }),
    [ratingsBySlug, loading],
  )

  return <RatingsContext.Provider value={value}>{children}</RatingsContext.Provider>
}

export function useRatings() {
  const ctx = useContext(RatingsContext)
  if (!ctx) return { ratingsBySlug: {}, ratingFor: () => null, loading: false }
  return ctx
}
