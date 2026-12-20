'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { COMPANY_INFO } from '@/lib/company'
import {
  FaWhatsapp,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaArrowRight,
  FaGlobe,
  FaSearch,
  FaUser,
  FaShoppingBag,
} from 'react-icons/fa'
import { useCart } from '@/lib/cart/CartProvider'
import CartDrawer from '@/components/luxury/CartDrawer'

const NAV_LINKS = [
  { label: 'Shop', href: '/products', isShop: true },
  { label: 'About Us', href: '/about' },
  { label: 'Quality', href: '/quality' },
  { label: 'Wholesale & Export', href: '/b2b-enquiry' },
  { label: 'Contact', href: '/contact' },
]

const CATEGORIES = ['Home', 'Hair Care', 'Skin Care', 'Wellness & Immunity', 'Raw Herbs', 'Shop', 'Combos']

export default function V16Header({ onFilter, onOpenAccount }: { onFilter: (cat: string) => void; onOpenAccount: () => void }) {
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { count, openCart } = useCart()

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
        <button
          type="button"
          onClick={onOpenAccount}
          className="text-sm font-medium border border-gray-300 rounded-full w-8 h-8 inline-flex items-center justify-center hover:bg-gray-50"
          aria-label="Account"
          title="Account"
        >
          <FaUser size={14} />
        </button>
        <button
          type="button"
          onClick={openCart}
          className="relative text-sm font-medium border border-gray-300 rounded-full px-2.5 py-1.5"
          aria-label={`Open cart (${count} items)`}
        >
          Bag ({count})
        </button>
        <button
          className="lg:hidden p-2 text-gray-900"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>
      {mobileOpen && (
        <div className="w-full border-t border-gray-100 py-3">
          <nav className="flex flex-col gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => { onFilter(cat); setMobileOpen(false) }}
                className="text-left bg-transparent border-0 p-2 text-inherit cursor-pointer"
              >
                {cat}
              </button>
            ))}
          </nav>
        </div>
      )}
      <CartDrawer />
    </header>
  )
}
