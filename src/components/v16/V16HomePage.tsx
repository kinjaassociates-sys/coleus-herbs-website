'use client'

import { useState, useEffect } from 'react'
import V16Header from '@/components/v16/V16Header'
import V16Hero from '@/components/v16/V16Hero'
import V16ProductGrid from '@/components/v16/V16ProductGrid'
import V16Footer from '@/components/v16/V16Footer'
import { useCart } from '@/lib/cart/CartProvider'
import AuthModal from '@/components/AuthModal'
import CartDrawer from '@/components/luxury/CartDrawer'

export default function V16HomePage() {
  const [category, setCategory] = useState('Home')
  const [searchQuery, setSearchQuery] = useState('')
  const [heroHidden, setHeroHidden] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const { openCart } = useCart()

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail
      if (detail && detail.action === 'open-cart') {
        openCart()
      }
    }
    window.addEventListener('coleus-nav', handler as EventListener)
    return () => window.removeEventListener('coleus-nav', handler as EventListener)
  }, [openCart])

  const handleFilter = (cat: string) => {
    setCategory(cat)
    setSearchQuery('')
    if (cat === 'Shop') {
      setHeroHidden(true)
    } else if (cat === 'Home') {
      setHeroHidden(false)
      window.scrollTo(0, 0)
    } else {
      setHeroHidden(true)
      window.scrollTo(0, 0)
    }
  }

  const handleInfo = (name: string) => {
    const infoMessages: Record<string, string> = {
      'About Us': 'COLEUS HERBS PRIVATE LIMITED — herbal products and natural wellness solutions.',
      'Contact Us': 'COLEUS HERBS PRIVATE LIMITED, #8, 10th Cross, Kanaka Nagar, Post - RT Nagar, Bangalore-560032.',
      'Our Quality': 'Quality documentation is pending confirmation.',
      'Manufacturing': 'Manufacturing details are pending confirmation.',
      'Why Choose Us': 'Explore our range of herbal products.',
      'Privacy Policy': 'Full privacy policy is pending approval. This preview stores cart data locally and does not collect payment details.',
    }
    const msg = infoMessages[name] || name
    alert(`${name}\n\n${msg}\n\ninfo@coleusherbs.com`)
  }

  return (
    <>
      {/* Announcement bar */}
      <div className="announce bg-[#243d26] text-white text-center py-[11px] text-[13px]">
        Discover the COLEUS herbal collection
      </div>

      <V16Header onFilter={handleFilter} onOpenAccount={() => setAccountOpen(true)} />

      {/* Category nav */}
      <nav id="nav" className="flex justify-center gap-6 flex-wrap px-4 py-3 border-b border-gray-300">
        {['Home', 'Hair Care', 'Skin Care', 'Wellness & Immunity', 'Raw Herbs', 'Shop', 'Combos'].map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            className={`bg-transparent border-0 px-1 py-1 text-inherit cursor-pointer ${cat === category ? 'underline underline-offset-5' : ''}`}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Notice banner */}
      <div className="notice bg-[#f6f3e8] py-2.5 text-center text-[12px]">
        Store preview · Prices are illustrative · Orders and payments are not enabled
      </div>

      <V16Hero hidden={heroHidden} />

      {/* Product grid area */}
      <main className="wrap max-w-[1440px] mx-auto px-[5%] py-9">
        <V16ProductGrid category={category} searchQuery={searchQuery} />
      </main>

      {/* CTA banner */}
      <section className="section-banner bg-[#f2f2e7] text-center py-10 mt-6">
        <h2 className="text-3xl font-normal mb-2">Discover COLEUS HERBS</h2>
        <p>Herbal powders, personal care and botanical products.</p>
        <button onClick={() => handleFilter('Shop')} className="primary bg-white border border-black px-5 py-3 rounded-[3px] cursor-pointer mt-3 text-sm">
          Shop all products
        </button>
      </section>

      <V16Footer onInfo={handleInfo} />

      {/* Floating enquiry button */}
      <a
        href="mailto:info@coleusherbs.com?subject=Product%20Enquiry"
        className="floating-enquiry fixed right-[30px] bottom-[14px] z-[5] inline-flex items-center gap-2.5 bg-[#159c49] text-white border-0 rounded-full px-[25px] py-[17px] font-bold no-underline hover:bg-[#148244]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M21 11.5a9 9 0 0 1-13.5 8L3 21l1.5-4.5A9 9 0 1 1 21 11.5Z" />
          <path d="M8 7c-3 4 5 11 8 8l1-2-3-1-1 1-3-3 1-1-1-3Z" />
        </svg>
        Enquire with us
      </a>

      {/* CartDrawer is rendered by V16Header to avoid duplicates */}
      <AuthModal open={accountOpen} onClose={() => setAccountOpen(false)} />
    </>
  )
}
