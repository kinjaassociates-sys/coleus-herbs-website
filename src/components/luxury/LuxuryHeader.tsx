'use client'

import { useState, useEffect, type FormEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { COMPANY_INFO } from '@/lib/company'
import { CATEGORY_GROUPS, productsInGroup } from '@/lib/collections'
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
import CartDrawer from './CartDrawer'

const NAV_LINKS = [
  { label: 'Shop', href: '/products', isShop: true },
  { label: 'About Us', href: '/about' },
  { label: 'Quality', href: '/quality' },
  { label: 'Wholesale & Export', href: '/b2b-enquiry' },
  { label: 'Contact', href: '/contact' },
]

// Mega menu categories = the storefront's filterable groups (real, working).
const MEGA_CATEGORIES = CATEGORY_GROUPS.map((g) => ({
  ...g,
  count: g.link ? 0 : productsInGroup(g).length,
}))

const QUICK_LINKS = [
  {
    title: 'For Homes',
    note: 'Ayurvedic powders, skincare & hair care for daily wellness.',
    href: '/products',
  },
  {
    title: 'For Businesses',
    note: 'Wholesale tiers, bulk quotes and private label via our B2B portal.',
    href: '/b2b-enquiry',
  },
  {
    title: 'For Global Buyers',
    note: 'Export enquiries with full documentation support.',
    href: '/export',
  },
]

/**
 * Aman-matched site header — clean white Shopify-style frame:
 *   • black announcement bar (#0a0a0a) with white text + export link
 *   • white sticky header, ink text (#262626), teal hover (#108474)
 *   • search / account / cart icons on the right, "Get a Quote" teal CTA
 *   • light mega menu panel (white cards, gray hairlines, teal accents)
 */
export default function LuxuryHeader() {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const { count, openCart } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Header search → the catalog's ?q= filter (shareable, back-button safe).
  function submitSearch(e: FormEvent) {
    e.preventDefault()
    const q = searchTerm.trim()
    router.replace(q ? `/products?q=${encodeURIComponent(q)}` : '/products', { scroll: true })
    setSearchTerm('')
    setSearchOpen(false)
  }

  return (
    <>
      {/* 1 — Announcement bar (Aman's tan #8d785d with black text) */}
      <div className="bg-tan-500 text-black text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-center sm:justify-between gap-4">
          <p className="tracking-wide truncate text-center sm:text-left">
            Premium herbal powders &amp; personal care — manufactured in India, supplied B2C, B2B &amp; export.
          </p>
          <Link
            href="/export"
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-black underline underline-offset-2 decoration-black/30 hover:decoration-black transition-colors shrink-0"
          >
            <FaGlobe size={11} />
            Export Enquiry <FaArrowRight size={11} />
          </Link>
        </div>
      </div>

      {/* 2 — White sticky header */}
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <div className="w-14 h-14 lg:w-16 lg:h-16 relative bg-white rounded-full flex items-center justify-center border border-gray-200">
                <Image
                  src={COMPANY_INFO.logo}
                  alt={COMPANY_INFO.name}
                  width={64}
                  height={64}
                  className="object-contain p-1.5"
                />
              </div>
              <div className="hidden md:block leading-tight">
                <p className="font-sans font-bold text-gray-900 text-lg tracking-wide">COLEUS HERBS</p>
                <p className="text-[10px] tracking-[0.35em] text-gold-600 uppercase">Private Limited</p>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
              {NAV_LINKS.map((link) =>
                link.isShop ? (
                  <div key={link.href} className="relative">
                    <button
                      className="text-gray-700 hover:text-gold-600 font-medium text-sm transition-colors inline-flex items-center gap-1.5"
                      onMouseEnter={() => setShopOpen(true)}
                      onFocus={() => setShopOpen(true)}
                      onClick={() => setShopOpen((v) => !v)}
                    >
                      {link.label}
                      <FaChevronDown
                        className={`transition-transform duration-200 ${shopOpen ? 'rotate-180' : ''}`}
                        size={10}
                      />
                    </button>
                    {/* Light mega menu panel */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-300 ${
                        shopOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}
                      onMouseLeave={() => setShopOpen(false)}
                    >
                      <div className="w-[46rem] max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-gray-100 shadow-2xl p-6 grid grid-cols-12 gap-6">
                        {/* Category column */}
                        <div className="col-span-5">
                          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-400 mb-4">
                            Shop by Category
                          </p>
                          <ul className="space-y-2.5">
                            {MEGA_CATEGORIES.map((cat) => (
                              <li key={cat.slug}>
                                <Link
                                  href={cat.link ?? `/products?category=${cat.slug}`}
                                  className="group flex items-center gap-2.5 text-sm text-gray-600 hover:text-gold-600 font-medium transition-colors"
                                  onMouseLeave={() => setShopOpen(false)}
                                >
                                  <span className="w-7 h-7 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-sm group-hover:border-gold-300 transition-colors">
                                    {cat.icon}
                                  </span>
                                  <span className="flex-1">{cat.name}</span>
                                  {!cat.link && (
                                    <span className="text-[11px] text-gray-400">{cat.count}</span>
                                  )}
                                  {cat.link && <FaArrowRight size={10} className="text-gold-500" />}
                                </Link>
                              </li>
                            ))}
                            <li className="pt-1">
                              <Link
                                href="/products"
                                className="text-sm font-semibold text-gold-600 hover:text-gold-700 inline-flex items-center gap-1.5"
                                onMouseLeave={() => setShopOpen(false)}
                              >
                                View all products <FaArrowRight size={11} />
                              </Link>
                            </li>
                          </ul>
                        </div>
                        {/* Quick-link cards */}
                        <div className="col-span-7 grid grid-cols-1 xl:grid-cols-3 gap-5">
                          {QUICK_LINKS.map((c) => (
                            <div
                              key={c.title}
                              className="flex flex-col bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-gold-300 hover:shadow-md transition-all"
                            >
                              <p className="text-sm font-sans font-semibold text-gray-900 mb-1.5">{c.title}</p>
                              <p className="text-xs text-gray-500 leading-relaxed flex-1">{c.note}</p>
                              <Link
                                href={c.href}
                                className="mt-3 text-xs font-semibold text-gold-600 hover:text-gold-700 inline-flex items-center gap-1.5"
                                onMouseLeave={() => setShopOpen(false)}
                              >
                                Enquire <FaArrowRight size={10} />
                              </Link>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-gray-700 hover:text-gold-600 font-medium text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* Search + account + cart + CTA + mobile toggle */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Search */}
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                className="p-2.5 text-gray-700 hover:text-gold-600 transition-colors"
                aria-label="Search products"
                aria-expanded={searchOpen}
              >
                <FaSearch size={16} />
              </button>

              {/* Account — no login infrastructure; routes to enquiry */}
              <Link
                href="/b2b-enquiry"
                className="hidden md:inline-flex p-2.5 text-gray-700 hover:text-gold-600 transition-colors"
                aria-label="Your account"
                title="Orders, returns & support via enquiry"
              >
                <FaUser size={16} />
              </Link>

              {/* Cart */}
              <button
                type="button"
                onClick={openCart}
                className="relative p-2.5 text-gray-700 hover:text-gold-600 transition-colors"
                aria-label={`Open cart (${count} items)`}
              >
                <FaShoppingBag size={16} />
                {count > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {count > 99 ? '99+' : count}
                  </span>
                )}
              </button>

              <Link
                href="/b2b-enquiry"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-primary-700 text-white text-sm font-semibold rounded-full hover:bg-primary-800 transition-colors shadow-sm"
              >
                <FaWhatsapp size={15} />
                Get a Quote
              </Link>
              <button
                className="lg:hidden p-2 text-gray-900"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
              </button>
            </div>
          </div>

          {/* Expanded search row */}
          {searchOpen && (
            <div className="pb-4 border-t border-gray-100 animate-slide-down">
              <form onSubmit={submitSearch} className="relative pt-4">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <input
                  autoFocus
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search herbal powders, skincare, hair care…"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                />
              </form>
            </div>
          )}
        </div>

        {/* Mobile menu (light) */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-4 animate-slide-down">
            <nav className="flex flex-col" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-5 py-3 text-gray-800 hover:text-gold-600 font-medium border-b border-gray-50 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-5 py-4 space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-600/80">Categories</p>
                <div className="grid grid-cols-2 gap-2">
                  {MEGA_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={cat.link ?? `/products?category=${cat.slug}`}
                      className="text-sm text-gray-600 hover:text-gold-600 flex items-center gap-2"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="text-base">{cat.icon}</span>
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="px-5 pt-2 border-t border-gray-100">
                <Link
                  href="/b2b-enquiry"
                  className="sm:hidden inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary-700 text-white text-sm font-semibold rounded-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <FaWhatsapp size={15} /> Get a Quote
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <CartDrawer />
    </>
  )
}
