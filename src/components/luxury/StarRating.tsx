'use client'

import { FaStar, FaStarHalf, FaRegStar } from 'react-icons/fa'

export interface RatingInfo {
  average: number
  total: number
}

interface StarRatingProps {
  rating: RatingInfo | null | undefined
  className?: string
  showCount?: boolean
}

/**
 * Real-data star rating. Renders only when `rating` is present — the caller
 * must pull it from /api/reviews (approved reviews only). Never invents a
 * number. 0 reviews ⇒ renders nothing at all, per the "no fake ratings" rule.
 */
export default function StarRating({ rating, className = '', showCount = true }: StarRatingProps) {
  if (!rating || rating.total === 0) return null

  const avg = rating.average
  const filled = Math.round(avg) // 1..5
  const half = avg - Math.floor(avg) >= 0.5 && filled < 5

  return (
    <div className={`flex items-center gap-1.5 ${className}`} aria-label={`Rated ${avg} out of 5 from ${rating.total} reviews`}>
      <div className="flex items-center gap-0.5 text-gold-500" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => {
          if (i < filled) return <FaStar key={i} size={11} />
          if (i === filled && half) return <FaStarHalf key={i} size={11} />
          return <FaRegStar key={i} size={11} className="text-gold-400/50" />
        })}
      </div>
      {showCount && (
        <span className="text-[11px] font-medium text-gray-500">
          ({rating.total} {rating.total === 1 ? 'review' : 'reviews'})
        </span>
      )}
    </div>
  )
}
