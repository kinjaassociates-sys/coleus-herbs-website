'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaTimes, FaCheck, FaArrowRight, FaWhatsapp } from 'react-icons/fa'
import type { Product } from '@/lib/products'
import { getDiscountPct, getBotanicalName } from '@/lib/products'
import { useCart } from '@/lib/cart/CartProvider'
import StarRating from './StarRating'

interface QuickViewProps {
  product: Product
  onClose: () => void
}

/**
 * Quick View — the AMAN HERBALS "peek" mechanic. A compact modal with the
 * product image, price, key benefits and Add-to-Cart. All data comes straight
 * from src/lib/products.ts; nothing is invented.
 */
export default function QuickView({ product, onClose }: QuickViewProps) {
  const { add } = useCart()
  const [qty, setQty] = useState(1)

  // Lock scroll while open.
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const discount = product.pricing ? getDiscountPct(product.pricing) : undefined
  const botanical = getBotanicalName(product.slug)

  function onAdd() {
    add(product.slug, product.pricing?.size, qty)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-primary-950/60 backdrop-blur-sm cursor-default"
        aria-label="Close quick view"
      />
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/80 text-gray-600 hover:bg-white hover:text-gray-900 flex items-center justify-center transition-colors"
          aria-label="Close"
        >
          <FaTimes size={15} />
        </button>

        {/* Image */}
        <div className="relative bg-ivory aspect-square md:aspect-auto">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="384px"
            className="object-contain p-8"
          />
          {discount !== undefined && (
            <span className="absolute top-4 left-4 text-[11px] font-semibold bg-discount-500 text-white px-2.5 py-1 rounded-full shadow-sm">
              {discount}% off
            </span>
          )}
        </div>

        {/* Info */}
        <div className="p-6 md:p-8 max-h-[80vh] md:max-h-none overflow-y-auto">
          <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-1.5">
            {product.category}
          </p>
          <h3 className="text-2xl font-serif font-semibold text-gray-900 leading-tight">
            {product.name}
          </h3>
          {botanical && <p className="text-sm italic text-gray-400 mt-1">{botanical}</p>}

          {product.pricing ? (
            <div className="flex items-baseline gap-2.5 mt-4">
              <span className="text-2xl font-bold text-gray-900">₹{product.pricing.price}</span>
              <span className="text-base text-gray-400 line-through">₹{product.pricing.mrp}</span>
              <span className="text-sm text-gray-400">/ {product.pricing.size}</span>
            </div>
          ) : (
            <span className="inline-block mt-4 text-xs font-medium text-secondary-700 bg-secondary-100 px-2.5 py-1 rounded-full">
              B2B / Enquiry
            </span>
          )}

          <p className="text-sm text-gray-600 leading-relaxed mt-4 line-clamp-3">
            {product.description}
          </p>

          <div className="mt-5">
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-gray-400 mb-2.5">
              Key benefits
            </h4>
            <ul className="grid grid-cols-1 gap-2">
              {product.benefits.slice(0, 4).map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                  <FaCheck className="text-primary-600 mt-0.5" size={11} /> {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity + actions */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-gray-500">Qty</span>
              <div className="inline-flex items-center border border-gray-200 rounded-full">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900"
                  aria-label="Decrease quantity"
                >
                  <span className="text-base leading-none">−</span>
                </button>
                <span className="w-8 text-center text-sm font-medium">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900"
                  aria-label="Increase quantity"
                >
                  <span className="text-base leading-none">+</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={onAdd}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
              >
                Add to cart <FaArrowRight size={13} />
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 text-gray-700 font-semibold rounded-full hover:bg-gray-50 transition-colors"
                >
                  View details
                </Link>
                <Link
                  href="/b2b-enquiry"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-gold-500/15 text-gold-700 font-semibold rounded-full hover:bg-gold-500/25 transition-colors"
                >
                  <FaWhatsapp size={14} /> Enquire
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
