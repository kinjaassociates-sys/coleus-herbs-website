import Link from 'next/link'
import Image from 'next/image'
import { COMPANY_INFO } from '@/lib/company'
import { FaLeaf, FaGlobeAmericas, FaHandshake, FaFlask, FaArrowRight } from 'react-icons/fa'
import { Kicker } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

const points = [
  { icon: FaLeaf, title: 'Genuine herbal ingredients', note: 'Sourced and processed from trusted agricultural regions.' },
  { icon: FaFlask, title: 'In-house processing', note: 'Controlled processing from sourcing to packaging.' },
  { icon: FaHandshake, title: 'B2B & wholesale', note: 'Bulk orders, private label and distributor support.' },
  { icon: FaGlobeAmericas, title: 'Export ready', note: 'Pan-India and international supply with documentation.' },
]

/**
 * "About Our Brand" — two-column block: clean white-framed image of the real
 * product lineup beside the brand story + supporting points (Aman-matched
 * light scheme: white canvas, gray hairlines, teal accents, ink button).
 */
export default function BrandIntro() {
  return (
    <section className="py-20 md:py-24 bg-cream border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <Reveal>
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/hero-banner.webp"
                  alt="COLEUS HERBS product range"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal delay={0.1}>
            <Kicker>About Our Brand</Kicker>
            <h2 className="text-3xl md:text-4xl font-sans font-semibold tracking-tight text-gray-900 leading-tight mt-4 mb-4">
              A manufacturer &amp; exporter of premium botanicals
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {COMPANY_INFO.name} is a manufacturer and exporter of premium herbal
              powders, Ayurvedic ingredients and natural personal-care products —
              supplying B2B, wholesale and export markets worldwide with quality,
              purity and reliable delivery.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-9">
              {points.map((p) => (
                <div key={p.title} className="flex items-start gap-3.5">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center">
                    <p.icon className="text-gold-500" size={18} />
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-gray-900 mb-0.5">{p.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{p.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
            >
              Our story <FaArrowRight size={13} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
