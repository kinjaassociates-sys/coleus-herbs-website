'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FaArrowRight, FaLeaf, FaAward, FaGlobeAmericas } from 'react-icons/fa'
import { Kicker } from './primitives'
import Reveal from './Reveal'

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

/**
 * Premium hero — forest-green canvas, botanical texture, a gold-framed square
 * of the real product lineup and a two-column CTAs + stat row. Copy mirrors the
 * existing brand voice; nothing invented beyond facts already on the site.
 */
export default function LuxuryHero() {
  return (
    <section className="relative bg-primary-950 overflow-hidden">
      {/* Ambient botanical texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.14] select-none">
        <div className="absolute -top-20 -left-10 text-9xl">🌿</div>
        <div className="absolute bottom-10 right-8 text-8xl">🍃</div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 text-7xl">☘️</div>
      </div>
      {/* Soft gold glows */}
      <div className="absolute -top-40 -right-40 w-[32rem] h-[32rem] bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[28rem] h-[28rem] bg-primary-700/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center py-16 md:py-24">
          {/* Copy */}
          <Reveal className="order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-6">
              <Kicker light>Heritage Botanicals · Since Sojat</Kicker>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif font-semibold text-ivory leading-[1.1] mb-6 text-balance">
              Nature&rsquo;s Goodness,
              <br />
              Refined for the Modern Home
            </h1>
            <p className="text-lg text-ivory/70 leading-relaxed max-w-xl mb-8">
              COLEUS HERBS crafts premium Ayurvedic powders and personal-care
              products, made in India and trusted for home wellness, B2B and
              export.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 text-primary-950 font-semibold rounded-full hover:bg-gold-400 transition-colors shadow-lg shadow-gold-900/30"
              >
                Shop the Range <FaArrowRight size={14} />
              </Link>
              <Link
                href="/b2b-enquiry"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-ivory/30 text-ivory font-semibold rounded-full hover:border-gold-400 hover:text-gold-300 transition-colors"
              >
                Wholesale &amp; Export
              </Link>
            </div>

            {/* Trust markers */}
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {TRUST_MARKERS.map((m) => (
                <div key={m.label} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-gold-400/20">
                    <m.icon className="text-gold-300" size={15} />
                  </div>
                  <span className="text-sm text-ivory/80">{m.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Product image with gold frame */}
          <Reveal delay={0.1} y={32} className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-400/20 to-transparent rounded-3xl blur-xl" />
              <div className="relative aspect-square rounded-3xl overflow-hidden border border-ivory/15 bg-ivory/5 p-4">
                <Image
                  src="/images/hero-main.webp"
                  alt="COLEUS HERBS premium product range"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              {/* Gold corner accents */}
              <div className="absolute -top-1 -left-1 w-10 h-10 border-t-2 border-l-2 border-gold-400 rounded-tl-2xl" />
              <div className="absolute -bottom-1 -right-1 w-10 h-10 border-b-2 border-r-2 border-gold-400 rounded-br-2xl" />

              {/* Floating stat chips */}
              <div className="absolute -left-3 sm:-left-6 top-8 bg-ivory rounded-2xl px-4 py-3 shadow-xl border border-gold-300/40 animate-pulse-slow">
                <p className="text-lg font-bold text-primary-900 leading-none">100%</p>
                <p className="text-[11px] text-gray-500 tracking-wide mt-1">Natural &amp; Pure</p>
              </div>
              <div className="absolute -right-3 sm:-right-6 bottom-10 bg-primary-900 rounded-2xl px-4 py-3 shadow-xl border border-gold-400/30">
                <p className="text-sm font-semibold text-gold-300">Made in India</p>
                <p className="text-[11px] text-ivory/60 mt-0.5">Sojat, Rajasthan</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stat hairline row */}
        <Reveal delay={0.15} y={20} className="pb-14">
          <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
            {STATS.map((s) => (
              <div key={s.label} className="text-center border-l border-gold-500/30 pl-4">
                <p className="text-lg md:text-2xl font-serif font-semibold text-ivory">{s.value}</p>
                <p className="text-[11px] md:text-xs tracking-[0.15em] uppercase text-ivory/50 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Bottom hairline */}
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
    </section>
  )
}
