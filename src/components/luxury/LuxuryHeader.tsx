'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { COMPANY_INFO } from '@/lib/company'
import { products } from '@/lib/products'
import { FaWhatsapp, FaBars, FaTimes, FaChevronDown, FaArrowRight } from 'react-icons/fa'

const NAV_LINKS = [
  { label: 'Shop', href: '/products', isShop: true },
  { label: 'About Us', href: '/about' },
  { label: 'Quality', href: '/quality' },
  { label: 'Wholesale & Export', href: '/b2b-enquiry' },
  { label: 'Contact', href: '/contact' },
]

// Category mega-menu — every target is an existing product category.
const CATEGORY_NAMES = Array.from(new Set(products.map((p) => p.category)))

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

export default function LuxuryHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Announcement bar — factual, no invented offers */}
      <div className="bg-primary-950 text-ivory/80 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <p className="tracking-wide truncate">
            Premium herbal powders &amp; personal care — manufactured in India, supplied B2C, B2B &amp; export.
          </p>
          <Link
            href="/export"
            className="hidden sm:inline-flex items-center gap-1.5 text-gold-300 hover:text-gold-200 transition-colors shrink-0"
          >
            Export Enquiry <FaArrowRight size={11} />
          </Link>
        </div>
      </div>

      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-primary-900/95 backdrop-blur-md shadow-lg' : 'bg-primary-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <div className="w-14 h-14 lg:w-16 lg:h-16 relative bg-ivory/10 rounded-full flex items-center justify-center">
                <Image
                  src={COMPANY_INFO.logo}
                  alt={COMPANY_INFO.name}
                  width={64}
                  height={64}
                  className="object-contain p-1.5"
                />
              </div>
              <div className="hidden md:block leading-tight">
                <p className="font-serif font-bold text-ivory text-lg tracking-wide">COLEUS HERBS</p>
                <p className="text-[10px] tracking-[0.35em] text-gold-400 uppercase">Private Limited</p>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
              {NAV_LINKS.map((link) =>
                link.isShop ? (
                  <div key={link.href} className="relative">
                    <button
                      className="text-ivory/85 hover:text-gold-400 font-medium text-sm transition-colors inline-flex items-center gap-1.5"
                      onMouseEnter={() => setShopOpen(true)}
                      onFocus={() => setShopOpen(true)}
                      onClick={() => setShopOpen((v) => !v)}
                    >
                      {link.label}
                      <FaChevronDown
                        className={`transition-transform ${shopOpen ? 'rotate-180' : ''}`}
                        size={10}
                      />
                    </button>
                    {/* Mega menu panel */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-300 ${
                        shopOpen
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible -translate-y-2'
                      }`}
                      onMouseLeave={() => setShopOpen(false)}
                    >
                      <div className="w-[44rem] max-w-[calc(100vw-2rem)] bg-ivory rounded-2xl border-t-2 border-gold-400 shadow-2xl p-6 grid grid-cols-5 gap-6">
                        <div>
                          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-400 mb-4">
                            Shop by Category
                          </p>
                          <ul className="space-y-2.5">
                            {CATEGORY_NAMES.map((cat) => (
                              <li key={cat}>
                                <Link
                                  href="/products"
                                  className="text-sm text-gray-600 hover:text-primary-700 font-medium transition-colors"
                                >
                                  {cat}
                                </Link>
                              </li>
                            ))}
                            <li>
                              <Link
                                href="/products"
                                className="text-sm font-semibold text-gold-600 hover:text-gold-700 inline-flex items-center gap-1.5"
                              >
                                View all <FaArrowRight size={11} />
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div className="col-span-4 grid grid-cols-3 gap-6">
                          {QUICK_LINKS.map((c) => (
                            <div key={c.title} className="flex flex-col">
                              <p className="text-sm font-serif font-semibold text-gray-900 mb-1.5">{c.title}</p>
                              <p className="text-xs text-gray-500 leading-relaxed flex-1">{c.note}</p>
                              <Link
                                href={c.href}
                                className="mt-3 text-xs font-semibold text-gold-600 hover:text-gold-700 inline-flex items-center gap-1.5"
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
                    className="text-ivory/85 hover:text-gold-400 font-medium text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/b2b-enquiry"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-gold-500 text-primary-950 text-sm font-semibold rounded-full hover:bg-gold-400 transition-colors"
              >
                <FaWhatsapp size={15} />
                Get a Quote
              </Link>
              <button
                className="lg:hidden p-2 text-ivory"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-primary-900 border-t border-white/10 py-4 animate-slide-down">
            <nav className="flex flex-col" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-5 py-3 text-ivory/90 hover:text-gold-300 font-medium border-b border-white/5 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-5 py-4 space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-400/80">Categories</p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORY_NAMES.map((cat) => (
                    <Link
                      key={cat}
                      href="/products"
                      className="text-sm text-ivory/70 hover:text-gold-300"
                      onClick={() => setMobileOpen(false)}
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="px-5 pt-2 border-t border-white/10">
                <Link
                  href="/b2b-enquiry"
                  className="sm:hidden inline-flex items-center justify-center gap-2 px-5 py-3 bg-gold-500 text-primary-950 text-sm font-semibold rounded-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <FaWhatsapp size={15} /> Get a Quote
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
