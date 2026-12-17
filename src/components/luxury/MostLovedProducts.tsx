'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaRegStar,
  FaShoppingBag,
  FaStar,
  FaStarHalf,
} from 'react-icons/fa'
import { getDiscountPct, type Product } from '@/lib/products'
import { mostLovedProducts } from '@/lib/collections'
import { useCart } from '@/lib/cart/CartProvider'
import { useRatings } from '@/lib/reviews/RatingsProvider'
import { SectionHeading } from './primitives'

/**
 * "Most Loved Products" — a standalone, self-contained section that sits
 * immediately BELOW the Hero (see src/app/page.tsx).
 *
 * Design follows the reference screenshot: a premium white/cream band with a
 * "Most Loved Products" heading + a "View All" link, and a horizontal,
 * snap-scrolling carousel of e-commerce product cards.
 *
 *   • Desktop: ~4 cards visible with the 5th peeking in from the right.
 *   • Mobile:  ~1.5–2 cards visible, native touch-swipe.
 *   • Cards: image, red "Sale N%" badge, title, strikethrough MRP, discounted
 *     price, star rating + review count, and a black rounded ADD TO CART
 *     button (shopping-bag icon) wired to the real cart.
 *
 * Fully isolated: uses only the shared cart + ratings providers and the
 * curated `mostLovedProducts()` collection. It does NOT touch the Hero or
 * any other section. Real-data rating rule: stars reflect approved reviews
 * only — when a product has none it shows an empty star row + "No reviews
 * yet" rather than an invented number.
 */

function MlpCard({ product }: { product: Product }) {
  const discount = product.pricing ? getDiscountPct(product.pricing) : undefined
  const { add, lastAddedKey } = useCart()
  const { ratingFor } = useRatings()
  const rating = ratingFor(product.slug)

  const avg = rating?.average ?? 0
  const total = rating?.total ?? 0
  const filled = Math.round(avg)
  const half = avg - Math.floor(avg) >= 0.5 && filled < 5

  const addSize = product.pricing?.size
  const justAdded = lastAddedKey === `${product.slug}::${addSize ?? ''}`

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-gold-300 hover:shadow-[0_20px_50px_-20px_rgba(38,38,38,0.25)]">
      {/* Image + sale badge */}
      <div className="relative aspect-square overflow-hidden bg-white">
        <Link href={`/products/${product.slug}`} aria-label={product.name} className="absolute inset-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 70vw"
            className="object-contain p-5 transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        {discount !== undefined && (
          <span className="absolute left-3 top-3 rounded-full bg-discount-500 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
            Sale {discount}%
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="min-h-[2.5rem] text-sm font-semibold leading-snug text-gray-900 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
          {product.name}
        </h3>

        {/* Rating + count (real reviews only, never invented) */}
        <div className="mt-1.5 flex items-center gap-1.5" aria-label={`${total} review${total === 1 ? '' : 's'}`}>
          <div className="flex items-center gap-0.5 text-gold-500" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => {
              if (i < filled) return <FaStar key={i} size={11} />
              if (i === filled && half) return <FaStarHalf key={i} size={11} />
              return <FaRegStar key={i} size={11} className="text-gold-400/50" />
            })}
          </div>
          <span className="text-[11px] text-gray-400">
            {total > 0 ? `(${total} ${total === 1 ? 'review' : 'reviews'})` : 'No reviews yet'}
          </span>
        </div>

        {/* Price */}
        {product.pricing ? (
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-lg font-bold text-gray-900">₹{product.pricing.price}</span>
            <span className="text-sm text-gray-400 line-through">₹{product.pricing.mrp}</span>
            <span className="text-xs text-gray-400">/ {product.pricing.size}</span>
          </div>
        ) : (
          <span className="mt-2 w-fit rounded-full bg-gold-50 px-2.5 py-1 text-xs font-medium text-gold-700">
            B2B / Enquiry
          </span>
        )}

        {/* Add to cart — wired to the real cart */}
        {product.pricing ? (
          <button
            type="button"
            onClick={() => add(product.slug, addSize)}
            className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
              justAdded ? 'bg-primary-100 text-primary-800' : 'bg-primary-700 text-white hover:bg-black'
            }`}
          >
            {justAdded ? (
              <>
                <FaCheck size={13} /> Added
              </>
            ) : (
              <>
                <FaShoppingBag size={14} /> Add to Cart
              </>
            )}
          </button>
        ) : (
          <Link
            href="/b2b-enquiry"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-700 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black"
          >
            <FaShoppingBag size={14} /> Enquire
          </Link>
        )}
      </div>
    </article>
  )
}

function CarouselArrow({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  const Icon = side === 'left' ? FaArrowLeft : FaArrowRight
  const pos = side === 'left' ? 'left-0 -ml-4' : 'right-0 -mr-4'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === 'left' ? 'Scroll products left' : 'Scroll products right'}
      className={`absolute top-[calc(50%-1.25rem)] z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-gray-100 bg-white text-gray-700 shadow-lg transition-all hover:text-primary-700 hover:shadow-xl md:flex ${pos}`}
    >
      <Icon size={17} />
    </button>
  )
}

function MlpCarousel({ items }: { items: Product[] }) {
  const railRef = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const sync = () => {
    const el = railRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }

  useLayoutEffect(() => {
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const el = railRef.current
    if (!el) return
    const io = new IntersectionObserver(sync, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length])

  const scroll = (dir: 'left' | 'right') => {
    const el = railRef.current
    if (!el) return
    const amount = Math.min(el.clientWidth * 0.8, 440)
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  if (items.length === 0) return null

  return (
    <div className="relative">
      {canLeft && <CarouselArrow side="left" onClick={() => scroll('left')} />}

      <div
        ref={railRef}
        onScroll={sync}
        role="list"
        aria-label="Most loved products"
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scroll-px-4 px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p) => (
          <div key={p.slug} role="listitem" className="w-[190px] shrink-0 snap-start sm:w-[230px] md:w-[250px] lg:w-[280px]">
            <MlpCard product={p} />
          </div>
        ))}
      </div>

      {canRight && <CarouselArrow side="right" onClick={() => scroll('right')} />}
    </div>
  )
}

export default function MostLovedProducts() {
  const items = mostLovedProducts()
  if (items.length === 0) return null

  return (
    <section className="border-b border-gray-100 bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            kicker="Customer Favourites"
            title="Most Loved Products"
            subtitle="The botanicals our customers reach for again and again — swipe through the favourites."
            align="left"
            className="!mb-0"
          />
          <Link
            href="/products"
            className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-gold-700 transition-colors hover:text-gold-800 sm:inline-flex"
          >
            View All <FaArrowRight size={13} />
          </Link>
        </div>

        <MlpCarousel items={items} />

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary-700 px-8 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-700 hover:text-white"
          >
            View All Products <FaArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  )
}
