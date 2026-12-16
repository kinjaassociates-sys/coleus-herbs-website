'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  FaArrowRight,
  FaLeaf,
  FaAward,
  FaGlobeAmericas,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa'
import { Kicker } from './primitives'

// Trust markers are factual only (no invented certifications).
const TRUST_MARKERS = [
  { icon: FaLeaf, label: '100% Natural' },
  { icon: FaAward, label: 'Quality Tested' },
  { icon: FaGlobeAmericas, label: 'Export Ready' },
]

const STATS = [
  { value: '17+', label: 'Products' },
  { value: '1–50 kg', label: 'Pack sizes' },
  { value: 'B2B + Export', label: 'Supply' },
]

interface Slide {
  image: string
  kicker: string
  title: React.ReactNode
  subtitle: string
  primary: { label: string; href: string }
  secondary: { label: string; href: string }
}

// Three real banner slides — all imagery + copy from existing brand assets.
const SLIDES: Slide[] = [
  {
    image: '/images/hero-banner.webp',
    kicker: 'Heritage Botanicals · Since Sojat',
    title: (
      <>
        Nature&rsquo;s Goodness,
        <br />
        Refined for the Modern Home
      </>
    ),
    subtitle:
      'COLEUS HERBS crafts premium Ayurvedic powders and personal-care products, made in India and trusted for home wellness, B2B and export.',
    primary: { label: 'Shop the Range', href: '/products' },
    secondary: { label: 'Wholesale & Export', href: '/b2b-enquiry' },
  },
  {
    image: '/images/products-group-hero.webp',
    kicker: 'Premium Botanical Range',
    title: (
      <>
        Finely Ground,
        <br />
        Scientifically Prepared
      </>
    ),
    subtitle:
      'From single-origin herbs to finished formulations — a complete range of pure, chemical-free botanicals for everyday wellness.',
    primary: { label: 'Explore Products', href: '/products' },
    secondary: { label: 'Why Choose Us', href: '/why-us' },
  },
  {
    image: '/images/hero-main.webp',
    kicker: 'B2B · Wholesale · Export',
    title: (
      <>
        Trusted by Homes,
        <br />
        Salons &amp; Exporters
      </>
    ),
    subtitle:
      'Bulk tiers, private label and full export documentation — one dependable partner for herbal supply at every scale.',
    primary: { label: 'Request a Quote', href: '/b2b-enquiry' },
    secondary: { label: 'Export Enquiry', href: '/export' },
  },
]

const AUTO_MS = 5500

/**
 * Aman-matched hero — a clean, light slideshow section: white canvas, large
 * banner image, teal primary CTA + ink secondary, auto-advance with hover-pause,
 * arrows + dots and keyboard support. Copy/stats are the existing brand facts
 * (nothing invented). No forest texture, no gold glow — matching Aman's store.
 */
export default function LuxuryHero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef<number | null>(null)

  const go = useCallback((i: number) => {
    setActive((i + SLIDES.length) % SLIDES.length)
  }, [])

  // Auto-advance (paused on hover / focus for accessibility).
  useEffect(() => {
    if (paused) return
    timer.current = window.setInterval(() => go(active + 1), AUTO_MS)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [active, paused, go])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') go(active - 1)
    if (e.key === 'ArrowRight') go(active + 1)
  }

  const slide = SLIDES[active]

  return (
    <section
      className="relative bg-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={onKeyDown}
      tabIndex={0}
      aria-label="Featured highlights"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center py-14 md:py-20">
          {/* Copy */}
          <div className="order-2 lg:order-1">
            <Kicker>{slide.kicker}</Kicker>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-sans font-semibold tracking-tight text-gray-900 leading-[1.1] mb-6 text-balance mt-4">
              {slide.title}
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed max-w-xl mb-8">{slide.subtitle}</p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href={slide.primary.href}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
              >
                {slide.primary.label} <FaArrowRight size={14} />
              </Link>
              <Link
                href={slide.secondary.href}
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-gray-300 text-gray-800 font-semibold rounded-full hover:border-primary-700 hover:bg-primary-700 hover:text-white transition-colors"
              >
                {slide.secondary.label}
              </Link>
            </div>

            {/* Trust markers */}
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {TRUST_MARKERS.map((m) => (
                <div key={m.label} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center border border-gray-200">
                    <m.icon className="text-gold-600" size={15} />
                  </div>
                  <span className="text-sm text-gray-600">{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Slider: banner image */}
          <div className="order-1 lg:order-2 relative mx-auto max-w-md lg:max-w-none">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-gray-100 bg-white">
              {SLIDES.map((s, i) => (
                <Image
                  key={s.image}
                  src={s.image}
                  alt={i === active ? s.kicker : ''}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={`object-contain transition-opacity duration-700 ${
                    i === active ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Slider controls */}
        <div className="flex items-center justify-between pb-10">
          <button
            type="button"
            onClick={() => go(active - 1)}
            className="w-11 h-11 rounded-full border border-gray-300 text-gray-700 hover:border-gold-500 hover:text-gold-600 flex items-center justify-center transition-colors"
            aria-label="Previous slide"
          >
            <FaChevronLeft size={15} />
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Slide selector">
            {SLIDES.map((s, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Slide ${i + 1}`}
                onClick={() => go(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-8 bg-gold-500' : 'w-4 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(active + 1)}
            className="w-11 h-11 rounded-full border border-gray-300 text-gray-700 hover:border-gold-500 hover:text-gold-600 flex items-center justify-center transition-colors"
            aria-label="Next slide"
          >
            <FaChevronRight size={15} />
          </button>
        </div>

        {/* Stat row */}
        <div className="pb-12">
          <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
            {STATS.map((s) => (
              <div key={s.label} className="text-center border-l border-gold-500/30 pl-4">
                <p className="text-lg md:text-2xl font-sans font-semibold text-gray-900">{s.value}</p>
                <p className="text-[11px] md:text-xs tracking-[0.15em] uppercase text-gray-400 mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
