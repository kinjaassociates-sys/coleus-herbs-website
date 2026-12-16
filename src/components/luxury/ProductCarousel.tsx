'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import ProductCard from './ProductCard'
import type { Product } from '@/lib/products'

interface ProductCarouselProps {
  products: Product[]
}

/**
 * Horizontal product carousel — the AMAN HERBALS "shop" mechanic: a
 * snap-scrolling rail with premium product cards and left/right arrows.
 *
 * Smooth (CSS scroll + scrollBy), accessible (a labelled scroll region with
 * list semantics), and responsive: card width adapts at sm/md breakpoints.
 * Arrows appear once there is content to reveal in that direction.
 */
export default function ProductCarousel({ products }: ProductCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const sync = () => {
    const el = railRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }

  // Evaluate overflow on mount + when the rail re-lays out (resize).
  useLayoutEffect(() => {
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [products.length])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    // If the rail sits below the fold, re-sync once it scrolls into view
    // (fonts/images settling can shift the scrollWidth).
    const el = railRef.current
    if (!el) return
    const io = new IntersectionObserver(sync, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products.length])

  const scroll = (dir: 'left' | 'right') => {
    const el = railRef.current
    if (!el) return
    const amount = Math.min(el.clientWidth * 0.8, 460)
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  if (products.length === 0) return null

  return (
    <div className="relative">
      {canLeft && <CarouselArrow side="left" onClick={() => scroll('left')} />}

      <div
        ref={railRef}
        onScroll={sync}
        className="flex gap-5 overflow-x-auto scroll-smooth scroll-px-4 px-1 pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="list"
        aria-label="Product carousel"
      >
        {products.map((p) => (
          <div key={p.slug} role="listitem" className="snap-start shrink-0 w-[240px] sm:w-[280px] md:w-[300px]">
            <ProductCard product={p} compact />
          </div>
        ))}
      </div>

      {canRight && <CarouselArrow side="right" onClick={() => scroll('right')} />}
    </div>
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
      className={`hidden md:flex ${pos} top-[calc(50%-2.5rem)] absolute z-10 w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100 items-center justify-center text-gray-700 hover:text-primary-700 hover:shadow-xl transition-all`}
    >
      <Icon size={18} />
    </button>
  )
}
