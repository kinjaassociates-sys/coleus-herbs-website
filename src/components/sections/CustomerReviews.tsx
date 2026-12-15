'use client'

import { useReviews } from '@/components/reviews/useReviews'
import ReviewDistribution from '@/components/reviews/ReviewDistribution'
import ReviewCard from '@/components/reviews/ReviewCard'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

// Homepage "Customer Reviews" section.
// - Shows the live aggregate rating + distribution (computed from approved
//   reviews actually in the database — never a hard-coded number).
// - Renders the most recent approved reviews as cards.
// - Renders nothing (the whole section hides) until at least one review is
//   approved, so the homepage is never cluttered with an empty/fake panel.
export default function CustomerReviews() {
  const { data, loading } = useReviews(undefined, 6)

  // Hidden until we have real, approved reviews. No fabricated numbers.
  if (loading || !data || data.totalApproved === 0) return null

  const hasAggregate = data.aggregate.total > 0
  const featured = data.reviews.slice(0, 6)

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white" aria-labelledby="reviews-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 id="reviews-heading" className="section-heading flex items-center justify-center gap-3">
            <FaStar className="text-amber-400" />
            What Our Customers Say
          </h2>
          <p className="section-subheading">
            Genuine reviews from customers who have used our products. Every review is
            verified and approved by our team.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Aggregate + distribution */}
          {hasAggregate && (
            <div className="md:sticky md:top-24">
              <div className="card p-6 md:p-8">
                <ReviewDistribution data={data.aggregate} />
                <a
                  href="/reviews"
                  className="mt-6 inline-flex items-center justify-center w-full btn-secondary py-2.5 text-sm"
                >
                  Read all reviews
                </a>
              </div>
            </div>
          )}

          {/* Review cards */}
          <div className={`${hasAggregate ? 'md:col-span-2' : 'md:col-span-3'} grid sm:grid-cols-2 gap-5`}>
            {featured.map((r) => (
              <ReviewCard key={r.id} review={r} showProduct />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
