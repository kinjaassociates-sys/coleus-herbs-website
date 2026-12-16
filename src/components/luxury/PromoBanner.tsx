import Link from 'next/link'
import Image from 'next/image'
import { FaArrowRight, FaTruck, FaGlobeAmericas, FaLeaf } from 'react-icons/fa'
import Reveal from './Reveal'

/**
 * Promotional banner — a wide, cinematic band built on the brand's own
 * lineup banner (hero-banner.webp), so no imagery is invented. It frames the
 * one concrete, on-enquiry offer that exists today (bulk pricing tiers,
 * 10–35% off retail for 1–50kg packs) and routes to the enquiry pages.
 */
export default function PromoBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <Reveal>
          <div className="relative rounded-3xl overflow-hidden border border-gold-500/20">
            {/* Banner backdrop */}
            <div className="absolute inset-0">
              <Image
                src="/images/hero-banner.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-950/80 to-primary-950/30" />
            </div>

            <div className="relative z-10 px-7 py-12 md:px-14 md:py-20">
              <div className="max-w-2xl">
                <p className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold-300 mb-4">
                  Bulk &amp; Wholesale
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-semibold text-ivory leading-tight mb-4 text-balance">
                  Bulk pricing on powders — <span className="text-gold-300">save up to 35%</span> on 50&nbsp;kg packs
                </h2>
                <p className="text-ivory/70 leading-relaxed mb-8">
                  Volume tiers from 1&nbsp;kg to 50&nbsp;kg for every powder in the range,
                  with private label and export documentation. Request a quote and
                  we&rsquo;ll prepare tailored offer pricing.
                </p>

                <div className="flex flex-wrap gap-3 mb-10">
                  <Link
                    href="/b2b-enquiry"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 text-primary-950 font-semibold rounded-full hover:bg-gold-400 transition-colors"
                  >
                    Request a bulk quote <FaArrowRight size={13} />
                  </Link>
                  <Link
                    href="/export"
                    className="inline-flex items-center gap-2 px-7 py-3.5 border border-ivory/30 text-ivory font-semibold rounded-full hover:border-gold-400 hover:text-gold-300 transition-colors"
                  >
                    Export enquiry
                  </Link>
                </div>

                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  {[
                    { icon: FaTruck, label: 'Bulk tiers · 1–50 kg' },
                    { icon: FaLeaf, label: 'Private label' },
                    { icon: FaGlobeAmericas, label: 'Export documentation' },
                  ].map((m) => (
                    <div key={m.label} className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                        <m.icon className="text-gold-300" size={13} />
                      </div>
                      <span className="text-sm text-ivory/80">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
