import Link from 'next/link'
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
 * export-ready product) with the real plant location, on a clean light band
 * (Aman-matched: white canvas, gray hairlines, teal accents, ink buttons).
 */
export default function QualityManufacturingStrip() {
  return (
    <section className="relative py-20 md:py-24 bg-cream border-t border-gray-100 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="Natural Ingredients & Quality Process"
            title="From raw herb to export-ready product"
            subtitle="A controlled, documented journey from sourcing to packaging."
          />
          <div className="text-center">
            <p className="text-sm text-gray-500">
              Manufactured at{' '}
              <Link
                href="/about"
                className="text-gold-600 underline underline-offset-4 hover:text-gold-700 transition-colors"
              >
                {COMPANY_INFO.plantAddress.location}
              </Link>
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.07}>
              <div className="group relative bg-white border border-gray-200 rounded-2xl p-7 text-center h-full hover:shadow-md transition-all duration-300">
                <div className="absolute top-5 right-5 text-4xl font-sans font-semibold text-gray-200 select-none group-hover:text-gold-300 transition-colors">
                  {i + 1}
                </div>
                <div className="w-14 h-14 mx-auto mb-4 bg-gold-50 border border-gold-200 rounded-full flex items-center justify-center">
                  <step.icon className="text-gold-500" size={22} />
                </div>
                <h3 className="text-lg font-sans font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="text-center mt-12">
          <Link
            href="/manufacturing"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-gray-900 text-gray-900 font-semibold rounded-full hover:bg-gray-900 hover:text-white transition-colors"
          >
            See our manufacturing process <FaArrowRight size={14} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
