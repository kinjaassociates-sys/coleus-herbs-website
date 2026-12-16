'use client'

import Link from 'next/link'
import { useReviews } from '@/components/reviews/useReviews'
import ReviewDistribution from '@/components/reviews/ReviewDistribution'
import ReviewCard from '@/components/reviews/ReviewCard'
import { FaArrowRight, FaStar } from 'react-icons/fa'
import { Kicker, GoldDivider } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

// Homepage "Customer Testimonials" section.
// - Shows the live aggregate rating + distribution (computed from approved
//   reviews actually in the database — never a hard-coded number).
// - Renders the most recent approved reviews as premium testimonial cards.
// - Renders nothing (the whole section hides) until at least one review is
//   approved, so the homepage is never cluttered with an empty/fake panel.
export default function CustomerReviews() {
  const { data, loading } = useReviews(undefined, 6)

  // Hidden until we have real, approved reviews. No fabricated numbers.
  if (loading || !data || data.totalApproved === 0) return null

  const hasAggregate = data.aggregate.total > 0
  const featured = data.reviews.slice(0, 6)

  return (
    <section className="relative py-20 md:py-28 bg-ivory overflow-hidden" aria-labelledby="reviews-heading">
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] select-none">
        <div className="absolute top-10 right-10 text-8xl">🌿</div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-4 mb-14">
          <Kicker>Customer Testimonials</Kicker>
          <h2 id="reviews-heading" className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif font-semibold text-gray-900 text-center">
            Words From Our Customers
          </h2>
          <GoldDivider />
          <p className="max-w-xl text-center text-base md:text-lg text-gray-500 leading-relaxed">
            Genuine reviews from homes, salons and businesses. Every review is
            verified and approved by our team.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Aggregate + distribution */}
          {hasAggregate && (
            <Reveal>
              <div className="lg:sticky lg:top-28 bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
                <div className="mb-5">
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-1">
                    Overall rating
                  </p>
                </div>
                <ReviewDistribution data={data.aggregate} />
                <Link
                  href="/reviews"
                  className="mt-7 inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary-900 text-ivory text-sm font-semibold rounded-full hover:bg-primary-800 transition-colors"
                >
                  Read all reviews <FaArrowRight size={12} />
                </Link>
              </div>
            </Reveal>
          )}

          {/* Review cards */}
          <div className={`${hasAggregate ? 'lg:col-span-2' : 'lg:col-span-3'} grid sm:grid-cols-2 gap-5`}>
            {featured.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.05}>
                <div className="h-full bg-white rounded-3xl border border-gray-100 p-1">
                  <div className="flex items-center gap-2 mb-3 px-2 pt-2">
                    <FaStar className="text-gold-500" size={14} />
                    <span className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                      Verified
                    </span>
                  </div>
                  <ReviewCard review={r} showProduct />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
