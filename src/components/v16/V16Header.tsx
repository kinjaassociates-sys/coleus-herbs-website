'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

const HERO_SLIDES = [
  { src: '/images/v16/hero-slide-1.webp', alt: 'COLEUS mixed product collection' },
  { src: '/images/v16/hero-slide-2.webp', alt: 'Rose Water Mist' },
  { src: '/images/v16/hero-slide-3.webp', alt: 'Natural Mehandi Cones' },
  { src: '/images/v16/hero-slide-4.webp', alt: 'Honey and Almond Body Lotion' },
  { src: '/images/v16/hero-slide-5.webp', alt: 'Botanical Hair Color' },
  { src: '/images/v16/hero-slide-6.webp', alt: 'Charcoal and Aloe Face Wash' },
  { src: '/images/v16/hero-slide-7.webp', alt: 'Kasturi Haldi Powder' },
  { src: '/images/v16/hero-slide-8.webp', alt: 'Sandalwood Powder' },
]

const CATEGORIES = ['Home', 'Hair Care', 'Skin Care', 'Wellness & Immunity', 'Raw Herbs', 'Shop', 'Combos']

export default function V16Header({ onFilter }: { onFilter: (cat: string) => void }) {
  const [search, setSearch] = useState('')
  const [cartCount, setCartCount] = useState(0)

  const updateCartCount = useCallback(() => {
    try {
      const cart = JSON.parse(localStorage.getItem('coleus-cart') || '{}') as Record<number, number>
      setCartCount(Object.values(cart).reduce((a, b) => a + b, 0))
    } catch {
      setCartCount(0)
    }
  }, [])

  useEffect(() => {
    updateCartCount()
    window.addEventListener('cart-updated', updateCartCount)
    return () => window.removeEventListener('cart-updated', updateCartCount)
  }, [updateCartCount])

  return (
    <header className="flex items-center justify-between px-[5%] py-[18px] border-b border-gray-200 gap-5 flex-wrap">
      <Link href="/" className="block w-[190px] max-w-[45vw] flex-shrink-0">
        <img src="/images/v16/logo.webp" alt="COLEUS" className="w-full h-auto" />
      </Link>
      <div className="flex items-center gap-3">
        <input
          type="search"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search products"
          className="px-3 py-2 border border-gray-400 rounded text-sm max-w-[180px]"
        />
        <CartButton count={cartCount} onFilter={onFilter} />
      </div>
    </header>
  )
}

function CartButton({ count, onFilter }: { count: number; onFilter: (cat: string) => void }) {
  return (
    <button
      onClick={() => onFilter('Shop')}
      className="px-3 py-2 text-sm font-medium hover:underline underline-offset-4"
    >
      Bag ({count})
    </button>
  )
}
