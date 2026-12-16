'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FaShoppingCart, FaCheck, FaWhatsapp, FaArrowRight } from 'react-icons/fa'
import type { Product } from '@/lib/products'
import { useCart } from '@/lib/cart/CartProvider'

/**
 * "Add to cart" + "Buy now" pair for the product detail page.
 * - Priced products: the headline variant (pricing.size) is added; "Buy now"
 *   adds and goes straight to the /cart enquiry checkout.
 * - B2B / enquiry-only products (no pricing): the pair becomes
 *   "Add to enquiry" (adds so the cart's quote flow includes it) + "Request
 *   quote".
 * - Variant picker: choose a packaging size from the real packagingSizes list.
 *   Bulk tiers use their bulkPrices tier; other sizes stay on-enquiry (0 ₹)
 *   and the cart/checkout will ask for confirmation — no invented prices.
 */
export default function AddToCartButton({ product }: { product: Product }) {
  const { add, lastAddedKey } = useCart()
  const router = useRouter()
  const [size, setSize] = useState<string | undefined>(product.pricing?.size)

  const isB2B = !product.pricing
  const headline = isB2B ? undefined : (size ?? product.pricing?.size)
  const justAdded =
    lastAddedKey === `${product.slug}::${headline ?? ''}`

  const bulkTier =
    size && product.bulkPrices?.find((b) => b.size === size)

  function handleAdd(buyNow: boolean) {
    add(product.slug, headline, 1)
    if (buyNow) router.push('/cart')
  }

  return (
    <div className="w-full">
      {/* Size variant picker — real packaging sizes from the data */}
      {product.packagingSizes.length > 1 && (
        <div className="mb-4">
          <p className="text-xs font-semibold tracking-[0.15em] uppercase text-gray-400 mb-2.5">
            Select size
          </p>
          <div className="flex flex-wrap gap-2">
            {product.packagingSizes.map((s) => {
              const active = (size ?? product.pricing?.size ?? 'default') === s
              const isBulkTier = product.bulkPrices?.some((b) => b.size === s)
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                    active
                      ? 'bg-primary-700 text-white'
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-gold-500'
                  }`}
                >
                  {s}
                  {isBulkTier && (
                    <span className="ml-1 text-[10px] opacity-70">(bulk)</span>
                  )}
                </button>
              )
            })}
          </div>
          {bulkTier && (
            <p className="text-xs text-gray-500 mt-2">
              Bulk price: <span className="font-semibold text-gray-800">₹{bulkTier.pricePerKg.toLocaleString('en-IN')}/kg</span> for {bulkTier.size} packs
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => handleAdd(false)}
          className={`inline-flex items-center gap-2 px-7 py-3.5 font-semibold rounded-full transition-all ${
            justAdded
              ? 'bg-primary-100 text-primary-800'
              : 'bg-primary-700 text-white hover:bg-primary-800 shadow-sm'
          }`}
        >
          {justAdded ? (
            <>
              <FaCheck size={15} /> Added
            </>
          ) : isB2B ? (
            <>
              <FaShoppingCart size={15} /> Add to enquiry
            </>
          ) : (
            <>
              <FaShoppingCart size={15} /> Add to cart
            </>
          )}
        </button>
        {isB2B ? (
          <Link
            href="/b2b-enquiry"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500/15 text-gold-700 font-semibold rounded-full hover:bg-gold-500/25 transition-colors"
          >
            Request quote <FaArrowRight size={13} />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => handleAdd(true)}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 text-white font-semibold rounded-full hover:bg-gold-600 transition-colors shadow-sm"
          >
            Buy now <FaArrowRight size={13} />
          </button>
        )}
      </div>
    </div>
  )
}
