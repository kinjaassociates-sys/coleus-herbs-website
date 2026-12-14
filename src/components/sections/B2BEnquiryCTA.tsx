import Link from 'next/link'
import { FaTags, FaHandshake, FaBoxOpen, FaGlobeAmericas, FaComments } from 'react-icons/fa'

const options = [
  { icon: FaTags, title: 'Request a Bulk Quote', note: 'Wholesale and bulk order pricing on request.', href: '/b2b-enquiry' },
  { icon: FaHandshake, title: 'Become a Distributor', note: 'Authorized distribution and retail partnerships.', href: '/b2b-enquiry' },
  { icon: FaBoxOpen, title: 'Private Label Enquiry', note: 'Custom branding and private label solutions.', href: '/b2b-enquiry' },
  { icon: FaGlobeAmericas, title: 'Export Enquiry', note: 'International orders with full documentation.', href: '/export' },
  { icon: FaComments, title: 'Contact Our Team', note: 'Reach us directly for any requirement.', href: '/contact' },
]

export default function B2BEnquiryCTA() {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            Partner With Us
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            B2B &amp; Wholesale Enquiry
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose the partnership that fits your business. Our team responds to
            every enquiry with a tailored offer.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {options.map((opt) => (
            <Link
              key={opt.title}
              href={opt.href}
              className="card p-7 flex flex-col group"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                <opt.icon className="text-primary-600 group-hover:text-white transition-colors" size={20} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{opt.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">{opt.note}</p>
              <span className="mt-4 text-sm font-semibold text-primary-600 group-hover:underline">
                Enquire now →
              </span>
            </Link>
          ))}

          {/* Filler card for visual balance on 3-column layouts */}
          <div className="hidden lg:flex card p-7 flex-col justify-center items-center text-center bg-primary-600 border-primary-600">
            <p className="text-white text-lg font-semibold mb-2">Need something specific?</p>
            <p className="text-primary-100 text-sm mb-5">
              Tell us exactly what you need and we will prepare a dedicated offer.
            </p>
            <Link
              href="/b2b-enquiry"
              className="inline-flex items-center justify-center bg-white text-primary-600 font-semibold px-6 py-3 rounded-full hover:bg-primary-50 transition-colors"
            >
              Start an enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
