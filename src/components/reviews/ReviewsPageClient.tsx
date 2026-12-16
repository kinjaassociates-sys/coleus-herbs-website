'use client'

import { useState } from 'react'
import { products } from '@/lib/products'
import { useReviews } from './useReviews'
import ReviewDistribution from './ReviewDistribution'
import ReviewCard from './ReviewCard'
import ReviewForm from './ReviewForm'
import { FaStar } from 'react-icons/fa'

export default function ReviewsPageClient() {
  const [productFilter, setProductFilter] = useState<string>('all')
  const activeSlug = productFilter === 'all' ? undefined : productFilter

  const { data, loading, error, reload } = useReviews(activeSlug, 50)

  return (
    <div className="grid lg:grid-cols-3 gap-8 items-start">
      {/* Left: list + filter */}
      <div className="lg:col-span-2">
        {data && data.totalApproved > 0 && (
          <div className="card p-6 md:p-8 mb-6">
            <ReviewDistribution
              data={data.aggregate}
              product={activeSlug ? products.find((p) => p.slug === activeSlug)?.name : undefined}
            />
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setProductFilter('all')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              activeSlug === undefined
                ? 'bg-primary-600 text-white border-primary-600'
                : 'bg-white text-gray-700 border-gray-200 hover:border-primary-400 hover:text-primary-600'
            }`}
          >
            All Products
          </button>
          {products.map((p) => (
            <button
              key={p.slug}
              onClick={() => setProductFilter(p.slug)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                activeSlug === p.slug
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-primary-400 hover:text-primary-600'
              }`}
            >
              {p.shortName}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-400">Loading reviews…</div>
        ) : error ? (
          <div className="py-16 text-center text-gray-500">{error}</div>
        ) : data && data.totalApproved === 0 ? (
          <div className="py-16 text-center text-gray-500">
            <p className="text-lg font-medium text-gray-700 mb-1">No reviews yet</p>
            <p>Be the first to share your genuine experience — your review is approved by our team before publication.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {data?.reviews.map((r) => (
              <ReviewCard key={r.id} review={r} showProduct />
            ))}
          </div>
        )}
      </div>

      {/* Right: form */}
      <div className="lg:sticky lg:top-24">
        <div className="card p-6 md:p-8">
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-1 flex items-center gap-2">
            <FaStar className="text-amber-400" />
            Share Your Experience
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Reviews are checked by our team before publishing. We only accept genuine
            customer feedback.
          </p>
          <ReviewForm initialProductSlug={activeSlug} compact />
        </div>
      </div>
    </div>
  )
}
