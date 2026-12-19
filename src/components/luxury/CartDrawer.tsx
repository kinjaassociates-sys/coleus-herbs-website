'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaTimes, FaTrash, FaPlus, FaMinus, FaArrowRight, FaShoppingBag, FaWhatsapp } from 'react-icons/fa'
import { useCart } from '@/lib/cart/CartProvider'
import { slugMap } from '@/lib/v16-products'

/**
 * Slide-in cart drawer. Lives under the site chrome (imported in
 * LuxuryHeader), so it appears on every page that uses the luxury header.
 *
 * - Priced items show their running total.
 * - B2B / on-enquiry items (unitPrice 0) show an "Enquiry" chip instead, and
 *   the drawer's primary CTA becomes "Request quote" — because this brand has
 *   no online payment flow, checkout is always an enquiry.
 * - The drawer closes itself (esc / overlay click) and locks body scroll.
 */
export default function CartDrawer() {
  const {
    resolved,
    total,
    count,
    remove,
    setQty,
    isOpen,
    closeCart,
    clear,
  } = useCart()

  const hasPriced = resolved.some((i) => i.unitPrice > 0)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeCart])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      {/* Overlay — stopPropagation prevents panel clicks from bubbling here */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-primary-950/60 backdrop-blur-sm cursor-default"
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-ivory shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <FaShoppingBag className="text-gold-600" size={18} />
            <h2 className="text-lg font-serif font-semibold text-gray-900">Your Cart</h2>
            {count > 0 && (
              <span className="text-xs font-semibold text-primary-700 bg-primary-700/10 px-2.5 py-1 rounded-full">
                {count} {count === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close cart"
          >
            <FaTimes size={16} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {resolved.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-16">
              <div className="w-16 h-16 rounded-full bg-gold-500/10 flex items-center justify-center">
                <FaShoppingBag className="text-gold-500" size={24} />
              </div>
              <div>
                <p className="font-serif font-semibold text-gray-900 text-lg">Your cart is empty</p>
                <p className="text-sm text-gray-500 mt-1">Add products to get started.</p>
              </div>
              <Link
                href="/products"
                onClick={closeCart}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
              >
                Browse products <FaArrowRight size={13} />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {resolved.map((item) => (
                <li key={`${item.slug}::${item.size ?? ''}`} className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-white border border-gray-100 overflow-hidden shrink-0 relative">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.isV16 ? (slugMap[Number(item.slug)] || item.slug) : item.slug}`}
                      onClick={closeCart}
                      className="font-medium text-gray-900 hover:text-primary-700 transition-colors text-sm line-clamp-2"
                    >
                      {item.product.name}
                    </Link>
                    {item.size && (
                      <p className="text-xs text-gray-500 mt-0.5">{item.size}</p>
                    )}
                    <div className="flex items-center gap-3 mt-2.5">
                      {item.unitPrice > 0 ? (
                        <>
                          <div className="inline-flex items-center border border-gray-200 rounded-full">
                            <button
                              type="button"
                              onClick={() => setQty(item.slug, item.size, item.qty - 1)}
                              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-900"
                              aria-label="Decrease quantity"
                            >
                              <FaMinus size={10} />
                            </button>
                            <span className="w-7 text-center text-sm font-medium">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => setQty(item.slug, item.size, item.qty + 1)}
                              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-900"
                              aria-label="Increase quantity"
                            >
                              <FaPlus size={10} />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-gray-900">
                            ₹{(item.unitPrice * item.qty).toLocaleString('en-IN')}
                          </span>
                        </>
                      ) : (
                        <span className="text-xs font-medium text-secondary-700 bg-secondary-100 px-2.5 py-1 rounded-full">
                          B2B / Enquiry
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.slug, item.size)}
                    className="self-start text-gray-400 hover:text-red-500 transition-colors"
                    aria-label={`Remove ${item.product.name}`}
                  >
                    <FaTrash size={13} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {resolved.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-5 space-y-4 bg-white">
            {hasPriced && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Subtotal</span>
                <span className="text-xl font-bold text-gray-900">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            )}
            <p className="text-xs text-gray-500 leading-relaxed">
              {hasPriced
                ? 'Retail price for listed sizes · Bulk &amp; wholesale prices confirmed on enquiry.'
                : 'This is a B2B / wholesale cart — our team will confirm current pricing.'}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={clear}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-50 transition-colors"
              >
                <FaTrash size={13} /> Clear
              </button>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors shadow-sm"
              >
                {hasPriced ? (
                  <>Checkout <FaArrowRight size={13} /></>
                ) : (
                  <>Request quote <FaWhatsapp size={14} /></>
                )}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
