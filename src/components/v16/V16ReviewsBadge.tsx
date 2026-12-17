'use client'

import { useState, useEffect } from 'react'

type Review = { name: string; title: string; body: string; rating: number }
type ReviewsMap = Record<string, Review[]>

export default function V16ReviewsBadge({ productId }: { productId: number }) {
  const [reviews, setReviews] = useState<ReviewsMap>({})

  useEffect(() => {
    try {
      setReviews(JSON.parse(localStorage.getItem('coleus-reviews-v1') || '{}'))
    } catch {
      setReviews({})
    }
  }, [])

  const productReviews = reviews[productId] || []
  const avg = productReviews.length ? productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length : 0

  return (
    <div className="reviews text-[#168575] mx-3 mb-2 text-left text-[13px]">
      {productReviews.length > 0
        ? `${'★'.repeat(Math.round(avg))}${'☆'.repeat(5 - Math.round(avg))} ${productReviews.length} review${productReviews.length === 1 ? '' : 's'}`
        : 'No reviews yet'}
    </div>
  )
}
