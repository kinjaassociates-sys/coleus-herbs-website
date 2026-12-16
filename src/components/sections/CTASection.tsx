'use client'

import { COMPANY_INFO } from '@/lib/company'
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaClock, FaArrowRight } from 'react-icons/fa'
import Link from 'next/link'
import { Kicker } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

/**
 * Aman-matched: light band (soft gray canvas), black ink text, teal accents,
 * ink + outline buttons. No forest band, no glows, no texture.
 */
export default function CTASection() {
  return (
    <section className="relative py-20 md:py-24 bg-cream border-t border-gray-100 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <Kicker>Get In Touch</Kicker>
            <h2 className="text-3xl md:text-4xl font-sans font-semibold tracking-tight text-gray-900 leading-tight mt-4 mb-4">
              Ready to partner with us?
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Whether you need bulk orders, private labeling, or wholesale
              partnerships — we&rsquo;re here to help. Reach out for a tailored
              consultation and quote.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/b2b-enquiry"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
              >
                Get a quote <FaArrowRight size={14} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-gray-400 text-gray-900 font-semibold rounded-full hover:border-gold-500 hover:text-gold-600 transition-colors"
              >
                Become our partner
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: FaEnvelope, label: 'Email Us', value: COMPANY_INFO.email, href: `mailto:${COMPANY_INFO.email}` },
                { icon: FaWhatsapp, label: 'Quick Enquiry', value: 'Send Enquiry', href: '/b2b-enquiry' },
                { icon: FaClock, label: 'Business Hours', value: COMPANY_INFO.businessHours, href: null },
                { icon: FaMapMarkerAlt, label: 'Office', value: `${COMPANY_INFO.address.city}, ${COMPANY_INFO.address.country}`, href: '/contact' },
              ].map((item) => (
                <div key={item.label} className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-gold-400 transition-colors">
                  <div className="w-10 h-10 bg-gold-50 border border-gold-200 rounded-full flex items-center justify-center mb-3">
                    <item.icon className="text-gold-500" size={18} />
                  </div>
                  <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">{item.label}</p>
                  {item.href ? (
                    item.href.startsWith('/') ? (
                      <Link href={item.href} className="text-gray-900 font-medium hover:text-gold-600 transition-colors text-sm">
                        {item.value}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-900 font-medium hover:text-gold-600 transition-colors text-sm"
                      >
                        {item.value}
                      </a>
                    )
                  ) : (
                    <p className="text-gray-900 font-medium text-sm">{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
