import { COMPANY_INFO } from '@/lib/company'
import { FaLeaf, FaGlobeAmericas, FaHandshake, FaFlask } from 'react-icons/fa'

const points = [
  { icon: FaLeaf, title: 'Genuine herbal ingredients', note: 'Sourced and processed from trusted agricultural regions.' },
  { icon: FaFlask, title: 'In-house processing', note: 'Controlled processing from sourcing to packaging.' },
  { icon: FaHandshake, title: 'B2B & wholesale', note: 'Bulk orders, private label and distributor support.' },
  { icon: FaGlobeAmericas, title: 'Export ready', note: 'Pan-India and international supply with documentation.' },
]

export default function BrandIntro() {
  return (
    <section className="py-14 md:py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            About COLEUS HERBS
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            {COMPANY_INFO.name}
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            A manufacturer and exporter of premium herbal powders, Ayurvedic
            ingredients and natural personal-care products — supplying B2B,
            wholesale and export markets worldwide with quality, purity and
            reliable delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((p) => (
            <div key={p.title} className="flex items-start gap-4 p-1">
              <div className="w-11 h-11 shrink-0 bg-primary-100 rounded-full flex items-center justify-center">
                <p.icon className="text-primary-600" size={20} />
              </div>
              <div>
                <h3 className="text-gray-900 font-semibold mb-1">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
