'use client'

import { COMPANY_INFO } from '@/lib/company'
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaClock, FaArrowRight } from 'react-icons/fa'
import Link from 'next/link'
import { Kicker, GoldDivider } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

export default function CTASection() {
  return (
    <section className="relative py-20 md:py-24 bg-primary-950 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.1] select-none">
        <div className="absolute -top-10 left-10 text-8xl">🌿</div>
        <div className="absolute bottom-6 right-10 text-7xl">🍃</div>
      </div>
      <div className="absolute -top-40 -right-40 w-[30rem] h-[30rem] bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <Kicker light>Get In Touch</Kicker>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-ivory leading-tight mt-4 mb-4">
              Ready to partner with us?
            </h2>
            <GoldDivider className="self-start" />
            <p className="text-ivory/70 text-lg mb-8 leading-relaxed">
              Whether you need bulk orders, private labeling, or wholesale
              partnerships — we&rsquo;re here to help. Reach out for a tailored
              consultation and quote.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/b2b-enquiry"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 text-primary-950 font-semibold rounded-full hover:bg-gold-400 transition-colors shadow-lg shadow-gold-900/30"
              >
                Get a quote <FaArrowRight size={14} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-ivory/30 text-ivory font-semibold rounded-full hover:border-gold-400 hover:text-gold-300 transition-colors"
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
                <div key={item.label} className="bg-white/5 border border-ivory/10 rounded-2xl p-5 hover:border-gold-400/40 transition-colors">
                  <div className="w-10 h-10 bg-ivory/10 border border-gold-400/20 rounded-full flex items-center justify-center mb-3">
                    <item.icon className="text-gold-300" size={18} />
                  </div>
                  <p className="text-ivory/50 text-xs uppercase tracking-wide mb-1">{item.label}</p>
                  {item.href ? (
                    item.href.startsWith('/') ? (
                      <Link href={item.href} className="text-ivory font-medium hover:text-gold-300 transition-colors text-sm">
                        {item.value}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ivory font-medium hover:text-gold-300 transition-colors text-sm"
                      >
                        {item.value}
                      </a>
                    )
                  ) : (
                    <p className="text-ivory font-medium text-sm">{item.value}</p>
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
