'use client'

import { useState, useEffect } from 'react'
import type { Product } from '@/lib/products'
import ProductImage from '@/components/ui/ProductImage'

/**
 * Product image gallery for the detail page.
 *
 * - Single image (no `gallery`): renders the main image only — identical to
 *   the previous behaviour.
 * - Multiple images: main image up top + a thumbnail rail below. Clicking a
 *   thumbnail swaps the main image. The active thumbnail is highlighted.
 *
 * Uses ProductImage (next/image) so existing fallback/gradient behaviour and
 * the unoptimized flag for remote URLs are preserved.
 */
export default function ProductImageGallery({ product }: { product: Product }) {
  const images =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image]

  const [active, setActive] = useState(0)

  // Reset if the product identity changes (e.g. navigating between products).
  useEffect(() => {
    setActive(0)
  }, [product.slug])

  const current = images[Math.min(active, images.length - 1)]
  const showThumbs = images.length > 1

  return (
    <div>
      <div className="w-full aspect-square bg-gradient-to-br from-primary-50 to-nature-100 rounded-2xl overflow-hidden">
        <ProductImage
          src={current}
          alt={`${product.name} — ${product.category} product`}
          slug={product.slug}
        />
      </div>

      {showThumbs && (
        <div className="mt-4 flex gap-3 flex-wrap">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1} of ${product.name}`}
              className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                i === active
                  ? 'border-primary-600 ring-2 ring-primary-200'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <div className="w-full h-full">
                <ProductImage src={src} alt="" slug={product.slug} width={160} height={160} />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
