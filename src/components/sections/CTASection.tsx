'use client'

import { COMPANY_INFO } from '@/lib/company'
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaClock, FaArrowRight } from 'react-icons/fa'
import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-16 md:py-20 bg-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Ready to Partner With Us?
            </h2>
            <p className="text-primary-100 text-lg mb-8 leading-relaxed">
              Whether you need bulk orders, private labeling, or wholesale partnerships — we are here to help. Contact us today for a free consultation and quote.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/b2b-enquiry" className="inline-flex items-center bg-white text-primary-600 px-8 py-3.5 rounded-full font-semibold hover:bg-primary-50 transition-colors">
                Get a Quote
                <FaArrowRight className="ml-2" size={16} />
              </Link>
              <Link href="/about" className="inline-flex items-center border-2 border-white text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white hover:text-primary-600 transition-colors">
                Become Our Partner
              </Link>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: FaEnvelope,
                label: 'Email Us',
                value: COMPANY_INFO.email,
                href: `mailto:${COMPANY_INFO.email}`,
              },
              {
                icon: FaWhatsapp,
                label: 'Quick Enquiry',
                value: 'Send Enquiry',
                href: '/b2b-enquiry',
              },
              {
                icon: FaClock,
                label: 'Business Hours',
                value: COMPANY_INFO.businessHours,
                href: null,
              },
              {
                icon: FaMapMarkerAlt,
                label: 'Office',
                value: `${COMPANY_INFO.address.city}, ${COMPANY_INFO.address.country}`,
                href: '/contact',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20"
              >
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-3">
                  <item.icon className="text-white" size={18} />
                </div>
                <p className="text-primary-100 text-sm mb-1">{item.label}</p>
                {item.href ? (
                  item.href.startsWith('/') ? (
                    <Link href={item.href} className="text-white font-semibold hover:text-primary-100 transition-colors">
                      {item.value}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-semibold hover:text-primary-100 transition-colors"
                    >
                      {item.value}
                    </a>
                  )
                ) : (
                  <p className="text-white font-semibold">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
