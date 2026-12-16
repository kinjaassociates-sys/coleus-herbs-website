import Link from 'next/link'
import Image from 'next/image'
import { COMPANY_INFO } from '@/lib/company'
import { FaLeaf, FaCogs, FaBoxOpen, FaCheckCircle, FaArrowRight } from 'react-icons/fa'
import { SectionHeading } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

const steps = [
  {
    icon: FaLeaf,
    title: 'Premium Sourcing',
    note: 'Raw herbs sourced from trusted agricultural regions with careful selection.',
  },
  {
    icon: FaCogs,
    title: 'Controlled Processing',
    note: 'Processing under documented good manufacturing practices for consistency.',
  },
  {
    icon: FaBoxOpen,
    title: 'Quality Packaging',
    note: 'Food-grade packaging in multiple sizes for domestic and export use.',
  },
  {
    icon: FaCheckCircle,
    title: 'Quality Control',
    note: 'In-process checks for purity, freshness and consistency across batches.',
  },
]

/**
 * "Natural Ingredients & Quality Process" — a 4-step journey (raw herb →
 * export-ready product) with the real plant location, set on a deep-forest
 * band so it reads as a premium process strip.
 */
export default function QualityManufacturingStrip() {
  return (
    <section className="relative py-20 md:py-28 bg-primary-950 overflow-hidden">
      {/* ambient texture + glows */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.08] select-none">
        <div className="absolute top-10 left-8 text-8xl">🌿</div>
        <div className="absolute bottom-8 right-8 text-7xl">🍃</div>
      </div>
      <div className="absolute -top-32 right-1/4 w-[26rem] h-[26rem] bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            light
            kicker="Natural Ingredients & Quality Process"
            title="From raw herb to export-ready product"
            subtitle="A controlled, documented journey from sourcing to packaging."
          />
          <div className="-mt-8 mb-14 text-center">
            <p className="text-sm text-ivory/60">
              Manufactured at{' '}
              <Link
                href="/about"
                className="text-gold-300 underline underline-offset-4 hover:text-gold-200 transition-colors"
              >
                {COMPANY_INFO.plantAddress.location}
              </Link>
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.07}>
              <div className="group relative bg-white/5 border border-ivory/10 rounded-2xl p-7 text-center h-full hover:bg-white/[0.08] hover:border-gold-400/40 transition-all duration-300">
                <div className="absolute top-5 right-5 text-4xl font-serif text-gold-400/25 select-none group-hover:text-gold-400/50 transition-colors">
                  {i + 1}
                </div>
                <div className="w-14 h-14 mx-auto mb-4 bg-ivory/10 border border-gold-400/30 rounded-full flex items-center justify-center">
                  <step.icon className="text-gold-300" size={22} />
                </div>
                <h3 className="text-lg font-serif font-semibold text-ivory mb-2">{step.title}</h3>
                <p className="text-sm text-ivory/60 leading-relaxed">{step.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="text-center mt-12">
          <Link
            href="/manufacturing"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-gold-400 text-gold-300 font-semibold rounded-full hover:bg-gold-500 hover:text-primary-950 hover:border-gold-500 transition-colors"
          >
            See our manufacturing process <FaArrowRight size={14} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
