import Link from 'next/link'
import { FaTags, FaHandshake, FaBoxOpen, FaGlobeAmericas, FaComments, FaArrowRight } from 'react-icons/fa'
import { Kicker, GoldDivider } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

const options = [
  { icon: FaTags, title: 'Request a Bulk Quote', note: 'Wholesale and bulk order pricing on request.', href: '/b2b-enquiry' },
  { icon: FaHandshake, title: 'Become a Distributor', note: 'Authorized distribution and retail partnerships.', href: '/b2b-enquiry' },
  { icon: FaBoxOpen, title: 'Private Label Enquiry', note: 'Custom branding and private label solutions.', href: '/b2b-enquiry' },
  { icon: FaGlobeAmericas, title: 'Export Enquiry', note: 'International orders with full documentation.', href: '/export' },
  { icon: FaComments, title: 'Contact Our Team', note: 'Reach us directly for any requirement.', href: '/contact' },
]

export default function B2BEnquiryCTA() {
  return (
    <section className="py-20 md:py-28 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-4 mb-14">
          <Kicker>Partner With Us</Kicker>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif font-semibold text-gray-900 text-center">
            B2B, Wholesale &amp; Private Label
          </h2>
          <GoldDivider />
          <p className="max-w-2xl text-center text-base md:text-lg text-gray-500 leading-relaxed">
            Choose the partnership that fits your business. Our team responds to
            every enquiry with a tailored offer.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {options.map((opt, i) => (
            <Reveal key={opt.title} delay={i * 0.05}>
              <Link
                href={opt.href}
                className="group card h-full flex flex-col bg-white border-gray-100 p-7 hover:border-gold-300 hover:shadow-[0_18px_40px_-20px_rgba(7,51,24,0.28)]"
              >
                <div className="w-14 h-14 bg-primary-900/5 border border-gold-400/30 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary-900 transition-all duration-300">
                  <opt.icon className="text-primary-800 group-hover:text-gold-300 transition-colors duration-300" size={22} />
                </div>
                <h3 className="text-lg font-serif font-semibold text-gray-900 mb-2 group-hover:text-primary-800 transition-colors">
                  {opt.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">{opt.note}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 group-hover:gap-2.5 transition-all duration-300">
                  Enquire now <FaArrowRight size={12} />
                </span>
              </Link>
            </Reveal>
          ))}

          {/* Filler card for visual balance on 3-column layouts */}
          <Reveal delay={0.25}>
            <div className="card h-full flex flex-col justify-center items-center text-center bg-primary-900 border-primary-900 p-7 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl" />
              <p className="text-white text-xl font-serif font-semibold mb-2">Need something specific?</p>
              <p className="text-ivory/60 text-sm mb-6">
                Tell us exactly what you need and we will prepare a dedicated offer.
              </p>
              <Link
                href="/b2b-enquiry"
                className="inline-flex items-center justify-center gap-2 bg-gold-500 text-primary-950 font-semibold px-6 py-3 rounded-full hover:bg-gold-400 transition-colors"
              >
                Start an enquiry <FaArrowRight size={13} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
