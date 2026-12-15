'use client'

import type { Product } from '@/lib/products'
import { useReviews } from './useReviews'
import ReviewDistribution from './ReviewDistribution'
import ReviewCard from './ReviewCard'
import ReviewForm from './ReviewForm'
import { FaStar } from 'react-icons/fa'

interface Props {
  product: Product
}

// Per-product reviews block for the product detail page.
// - Fetches only this product's approved reviews.
// - Emits schema.org Review + AggregateRating JSON-LD from the LIVE data
//   (never a fabricated rating). If a product has no approved reviews yet,
//   the block shows only the "write a review" form and emits no rating schema.
export default function ProductReviews({ product }: Props) {
  const { data, loading } = useReviews(product.slug, 8)

  const has = !!data && data.totalApproved > 0

  // Review + aggregate JSON-LD built from the actual approved reviews.
  const reviewJsonLd: object[] = []
  if (has && data) {
    // NEXT_PUBLIC_SITE_URL is inlined into the client bundle by Next.js, so
    // the JSON-LD is identical on the server and client (no mismatch).
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'
    const itemUrl = `${baseUrl}/products/${product.slug}`

    for (const r of data.reviews) {
      reviewJsonLd.push({
        '@type': 'Review',
        itemReviewed: { '@type': 'Product', name: product.name, url: itemUrl },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: r.rating,
          bestRating: 5,
        },
        author: {
          '@type': 'Person',
          name: r.author.name,
          ...(r.author.company ? { worksFor: { '@type': 'Organization', name: r.author.company } } : {}),
        },
        datePublished: r.createdAt,
        reviewBody: r.text,
      })
    }

    reviewJsonLd.push({
      '@type': 'AggregateRating',
      itemReviewed: { '@type': 'Product', name: product.name, url: itemUrl },
      ratingValue: data.aggregate.average,
      reviewCount: data.aggregate.total,
      bestRating: 5,
      worstRating: 1,
      distribution: data.aggregate.distribution,
    })
  }

  return (
    <section className="py-12 md:py-16 bg-white" aria-labelledby="product-reviews-heading">
      {/* Emit review schema only when there is real data behind it. */}
      {reviewJsonLd.length > 0 &&
        reviewJsonLd.map((obj, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }}
          />
        ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <h2 id="product-reviews-heading" className="section-heading !mb-0 flex items-center gap-2.5">
            <FaStar className="text-amber-400" />
            Customer Reviews
          </h2>
          {has && data && (
            <span className="text-sm font-medium text-gray-500">
              ({data.aggregate.total} {data.aggregate.total === 1 ? 'review' : 'reviews'})
            </span>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            {has && data && (
              <div className="card p-6 mb-6">
                <ReviewDistribution data={data.aggregate} />
              </div>
            )}

            {loading ? (
              <div className="py-10 text-center text-gray-400">Loading reviews…</div>
            ) : has && data ? (
              <div className="space-y-4">
                {data.reviews.map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            ) : (
              <div className="py-8 text-gray-500 text-center bg-gray-50 rounded-2xl">
                <p className="font-medium text-gray-700 mb-1">No reviews for {product.shortName} yet</p>
                <p className="text-sm">Be the first to share your genuine experience.</p>
              </div>
            )}
          </div>

          <div>
            <div className="card p-6 md:p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Write a Review</h3>
              <p className="text-sm text-gray-500 mb-6">
                Reviewed and approved by our team before publishing.
              </p>
              <ReviewForm initialProductSlug={product.slug} compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
