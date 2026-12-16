import Link from 'next/link'
import Image from 'next/image'
import { COMPANY_INFO } from '@/lib/company'
import { FaLeaf, FaGlobeAmericas, FaHandshake, FaFlask, FaArrowRight } from 'react-icons/fa'
import { Kicker, GoldDivider } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

const points = [
  { icon: FaLeaf, title: 'Genuine herbal ingredients', note: 'Sourced and processed from trusted agricultural regions.' },
  { icon: FaFlask, title: 'In-house processing', note: 'Controlled processing from sourcing to packaging.' },
  { icon: FaHandshake, title: 'B2B & wholesale', note: 'Bulk orders, private label and distributor support.' },
  { icon: FaGlobeAmericas, title: 'Export ready', note: 'Pan-India and international supply with documentation.' },
]

/**
 * "About Our Brand" — a two-column heritage block: a gold-framed image of the
 * real product lineup beside the brand story + supporting points.
 */
export default function BrandIntro() {
  return (
    <section className="py-20 md:py-28 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <Reveal>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-400/15 to-transparent rounded-3xl blur-xl" />
              <div className="relative rounded-3xl overflow-hidden border border-gold-300/40 bg-white shadow-xl">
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
              {/* Corner accent */}
              <div className="absolute -top-2 -left-2 w-10 h-10 border-t-2 border-l-2 border-gold-400 rounded-tl-2xl" />
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal delay={0.1}>
            <Kicker>About Our Brand</Kicker>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif font-semibold text-gray-900 leading-tight mt-4 mb-4">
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
                  <div className="w-11 h-11 shrink-0 rounded-full bg-primary-900/5 border border-gold-400/40 flex items-center justify-center">
                    <p.icon className="text-primary-800" size={18} />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-gray-900 mb-0.5">{p.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{p.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <GoldDivider className="self-start" />

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-primary-900 text-ivory font-semibold rounded-full hover:bg-primary-800 transition-colors"
            >
              Our story <FaArrowRight size={13} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
