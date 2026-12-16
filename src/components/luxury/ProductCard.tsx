import Link from 'next/link'
import Image from 'next/image'
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa'
import { getDiscountPct, getBotanicalName } from '@/lib/products'
import type { Product } from '@/lib/products'

interface ProductCardProps {
  product: Product
  /** Show the "View" + enquiry CTAs. Default true. */
  showActions?: boolean
  /** Compact variant for carousels / tight grids. */
  compact?: boolean
}

/**
 * The single product card used across the premium layer — Most Loved, Best
 * Sellers, Featured Collections, and the /products catalog. One card, many
 * placements, so hover/typography stay consistent site-wide.
 *
 * Pricing + botanical name all come from src/lib/products.ts — nothing here is
 * invented. Enquiry-only products (no `pricing`) show a "B2B / Enquiry" chip
 * instead of a price, matching the rest of the site.
 */
export default function ProductCard({ product, showActions = true, compact = false }: ProductCardProps) {
  const discount = product.pricing ? getDiscountPct(product.pricing) : undefined
  const botanical = getBotanicalName(product.slug)

  return (
    <div
      className={`group relative flex flex-col bg-white rounded-3xl border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-[0_24px_60px_-24px_rgba(7,51,24,0.28)] hover:-translate-y-1.5 hover:border-gold-300 ${
        compact ? '' : ''
      }`}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-ivory">
        <Image
          src={product.image}
          alt={product.name}
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {discount !== undefined && (
          <span className="absolute top-4 left-4 text-[11px] font-semibold bg-gold-500 text-primary-950 px-2.5 py-1 rounded-full shadow-sm">
            {discount}% off
          </span>
        )}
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

        {product.pricing ? (
          <div className="flex items-baseline gap-2 mb-5">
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
          <div className="mt-auto flex gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 bg-primary-900 text-ivory text-sm font-semibold rounded-full hover:bg-primary-800 transition-colors"
            >
              View <FaArrowRight size={12} />
            </Link>
            <Link
              href="/b2b-enquiry"
              className="inline-flex items-center justify-center px-3.5 bg-gold-500/15 text-gold-700 rounded-full hover:bg-gold-500/30 transition-colors"
              aria-label={`Enquire about ${product.name}`}
            >
              <FaWhatsapp size={15} />
            </Link>
          </div>
        )}
      </div>

      {/* Gold hairline sweep on hover */}
      <div className="h-0.5 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </div>
  )
}
