import Link from 'next/link'
import { COMPANY_INFO } from '@/lib/company'
import { FaLeaf, FaCogs, FaBoxOpen, FaCheckCircle } from 'react-icons/fa'

const steps = [
  { icon: FaLeaf, title: 'Premium Sourcing', note: 'Raw herbs sourced from trusted agricultural regions with careful selection.' },
  { icon: FaCogs, title: 'Controlled Processing', note: 'Processing under documented good manufacturing practices for consistency.' },
  { icon: FaBoxOpen, title: 'Quality Packaging', note: 'Food-grade packaging in multiple sizes for domestic and export use.' },
  { icon: FaCheckCircle, title: 'Quality Control', note: 'In-process checks for purity, freshness and consistency across batches.' },
]

export default function QualityManufacturingStrip() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            How We Work
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Quality &amp; Manufacturing
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A controlled journey from raw herb to finished, export-ready product.
            Our manufacturing facility is at{' '}
            <Link href="/about" className="text-primary-600 font-medium hover:underline">
              {COMPANY_INFO.plantAddress.location}
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.title} className="card p-7 text-center relative">
              <div className="absolute top-5 right-5 text-4xl font-serif text-primary-100 select-none">{i + 1}</div>
              <div className="w-14 h-14 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <step.icon className="text-primary-600" size={22} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.note}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/manufacturing" className="btn-secondary">
            See our manufacturing process
          </Link>
        </div>
      </div>
    </section>
  )
}
