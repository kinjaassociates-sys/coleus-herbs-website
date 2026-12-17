'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  FaArrowRight,
  FaWhatsapp,
  FaShoppingCart,
  FaEye,
  FaCheck,
} from 'react-icons/fa'
import { getDiscountPct, getBotanicalName } from '@/lib/products'
import type { Product } from '@/lib/products'
import { useCart } from '@/lib/cart/CartProvider'
import { useRatings } from '@/lib/reviews/RatingsProvider'
import StarRating from './StarRating'
import QuickView from './QuickView'

interface ProductCardProps {
  product: Product
  /** Show the "View" + enquiry CTAs. Default true. */
  showActions?: boolean
  /** Compact variant for carousels / tight grids. */
  compact?: boolean
}

/**
 * The single product card used across the premium layer — Most Loved, Best
 * Sellers, Featured Collections, the /products catalog, and related-product
 * rails. One card, many placements, so hover/typography stay consistent.
 *
 * Aman-style commerce additions (all wired to real data):
 *  • Add to cart (localStorage cart → /cart enquiry checkout)
 *  • Quick View modal
 *  • Star rating — only when the product has approved reviews (never invented)
 *
 * Pricing + botanical name come from src/lib/products.ts; enquiry-only
 * products (no `pricing`) show a "B2B / Enquiry" chip instead of a price.
 */
export default function ProductCard({
  product,
  showActions = true,
  compact = false,
}: ProductCardProps) {
  const discount = product.pricing ? getDiscountPct(product.pricing) : undefined
  const botanical = getBotanicalName(product.slug)
  const { add, lastAddedKey } = useCart()
  const { ratingFor } = useRatings()
  const [quickView, setQuickView] = useState(false)

  const addSize = product.pricing?.size
  const justAdded =
    lastAddedKey === `${product.slug}::${addSize ?? ''}`

  return (
    <>
      <div
        className={`group relative flex flex-col bg-white rounded-3xl border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-[0_24px_60px_-24px_rgba(7,51,24,0.28)] hover:-translate-y-1.5 hover:border-gold-300 ${
          compact ? '' : ''
        }`}
      >
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-ivory">
          <Link href={`/products/${product.slug}`} className="absolute inset-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-contain p-6 transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </Link>
          <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
            {discount !== undefined && (
              <span className="text-[11px] font-semibold bg-discount-500 text-white px-2.5 py-1 rounded-full shadow-sm">
                {discount}% off
              </span>
            )}
          </div>

          {/* Quick view — appears on hover (desktop), always available on touch */}
          <div className="absolute inset-x-0 bottom-0 flex justify-center pb-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <button
              type="button"
              onClick={() => setQuickView(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/95 text-gray-800 text-xs font-semibold rounded-full shadow-lg border border-gray-100 hover:bg-white hover:text-primary-700 transition-colors backdrop-blur"
            >
              <FaEye size={12} /> Quick view
            </button>
          </div>
        </div>

        {/* Body */}
        <div className={`flex flex-col flex-1 ${compact ? 'p-5' : 'p-6'}`}>
          <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-1.5">
            {product.category}
          </p>
          <h3 className="text-lg font-serif font-semibold text-gray-900 leading-snug mb-1 group-hover:text-primary-800 transition-colors">
            {product.name}
          </h3>
          {botanical && !compact && (
            <p className="text-xs italic text-gray-400 mb-3">{botanical}</p>
          )}

          {/* Real-data rating — renders nothing when no approved reviews exist */}
          <StarRating rating={ratingFor(product.slug)} />

          {product.pricing ? (
            <div className="flex items-baseline gap-2 mt-2.5 mb-5">
              <span className="text-xl font-bold text-gray-900">₹{product.pricing.price}</span>
              <span className="text-sm text-gray-400 line-through">₹{product.pricing.mrp}</span>
              <span className="text-xs text-gray-400">/ {product.pricing.size}</span>
            </div>
          ) : (
            <div className="mb-5">
              <span className="text-xs font-medium text-secondary-700 bg-secondary-100 px-2.5 py-1 rounded-full">
                B2B / Enquiry
              </span>
            </div>
          )}

          {showActions && (
            <div className="mt-auto">
              <div className="flex items-center gap-2 mb-2.5">
                <button
                  type="button"
                  onClick={() => add(product.slug, addSize)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 py-3 text-sm font-semibold rounded-full transition-all ${
                    justAdded
                      ? 'bg-primary-100 text-primary-800'
                      : 'bg-primary-700 text-white hover:bg-primary-800'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <FaCheck size={13} /> Added to cart
                    </>
                  ) : (
                    <>
                      <FaShoppingCart size={13} /> Add to cart
                    </>
                  )}
                </button>
                <Link
                  href="/b2b-enquiry"
                  className="inline-flex items-center justify-center w-11 h-11 bg-gold-500/15 text-gold-700 rounded-full hover:bg-gold-500/30 transition-colors shrink-0"
                  aria-label={`Enquire about ${product.name}`}
                >
                  <FaWhatsapp size={15} />
                </Link>
              </div>
              {!compact && (
                <Link
                  href={`/products/${product.slug}`}
                  className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-medium text-gray-500 hover:text-primary-700 transition-colors"
                >
                  View details <FaArrowRight size={11} />
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Gold hairline sweep on hover */}
        <div className="h-0.5 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>

      {quickView && (
        <QuickView product={product} onClose={() => setQuickView(false)} />
      )}
    </>
  )
}
