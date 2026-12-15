'use client'

import { COMPANY_INFO } from '@/lib/company'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa'

// On the homepage, these nav items open in-page tab sections (hash anchors)
// instead of navigating to separate pages. Everywhere else they keep their
// original full-page routes.
const HOME_TAB_HREFS: Record<string, string> = {
  '/about': '#about',
  '/products': '#products',
  '/quality': '#quality',
  '/b2b-enquiry': '#b2b',
  '/contact': '#contact',
}
const HOME_TABS = ['about', 'products', 'quality', 'b2b', 'contact']

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<string | null>(null)

  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Track the active homepage tab for the active nav indicator.
  useEffect(() => {
    if (!isHome) return
    const apply = () => {
      const hash = (window.location.hash || '').replace(/^#/, '')
      setActiveTab(HOME_TABS.includes(hash) ? hash : null)
    }
    apply()
    window.addEventListener('hashchange', apply)
    return () => window.removeEventListener('hashchange', apply)
  }, [isHome])

  const navLinks = COMPANY_INFO.navLinks

  // On the homepage, content items become hash anchors; other pages keep
  // their original hrefs. Home always points to "/".
  const hrefFor = (href: string) => (isHome ? HOME_TAB_HREFS[href] ?? href : href)
  const isActive = (href: string) => isHome && HOME_TAB_HREFS[href] === `#${activeTab}`

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <div className="w-36 h-36 relative">
              <img
                src={COMPANY_INFO.logo}
                alt={COMPANY_INFO.name}
                className="object-contain w-full h-full"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={hrefFor(link.href)}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`nav-link text-sm ${isActive(link.href) ? 'nav-link-active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/b2b-enquiry"
              className="btn-whatsapp text-sm"
            >
              <FaWhatsapp className="mr-2" size={18} />
              Enquire Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-4 animate-slide-down">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={hrefFor(link.href)}
                  className={`px-4 py-2 font-medium transition-colors ${
                    isActive(link.href)
                      ? 'text-primary-600 font-semibold bg-primary-50'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-4 pt-3 border-t border-gray-100">
                <Link
                  href="/b2b-enquiry"
                  className="btn-whatsapp w-full justify-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FaWhatsapp className="mr-2" size={18} />
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
