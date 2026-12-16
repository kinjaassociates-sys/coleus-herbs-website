import Link from 'next/link'
import Image from 'next/image'
import { COMPANY_INFO } from '@/lib/company'
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaArrowRight,
} from 'react-icons/fa'
import { Kicker } from './primitives'

/**
 * Aman-matched footer — light section: white canvas (#ffffff), black
 * foreground (#000000), gray muted text, teal accents. No dark forest band,
 * no gold hairline, no texture.
 */
export default function LuxuryFooter() {
  const a = COMPANY_INFO.address
  return (
    <footer className="bg-white text-black">
      {/* top hairline */}
      <div className="h-px bg-gray-200" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 relative bg-white rounded-full flex items-center justify-center border border-gray-200">
                <Image
                  src={COMPANY_INFO.logo}
                  alt={COMPANY_INFO.name}
                  width={56}
                  height={56}
                  className="object-contain p-1.5"
                />
              </div>
              <div className="leading-tight">
                <h3 className="font-sans font-bold text-black text-lg">COLEUS HERBS</h3>
                <p className="text-[10px] tracking-[0.3em] text-gold-600 uppercase">Private Limited</p>
              </div>
            </div>
            <p className="text-gray-500 mb-6 leading-relaxed text-sm">
              Premium Ayurvedic powders and personal-care products — made in India,
              trusted for home wellness, B2B and export.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebook, href: COMPANY_INFO.social.facebook, label: 'Facebook' },
                { icon: FaInstagram, href: COMPANY_INFO.social.instagram, label: 'Instagram' },
                { icon: FaLinkedin, href: COMPANY_INFO.social.linkedin, label: 'LinkedIn' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center text-gray-700 hover:bg-gold-500 hover:border-gold-500 hover:text-white transition-colors"
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <Kicker>Our Products</Kicker>
            <ul className="mt-4 space-y-3">
              {COMPANY_INFO.footerLinks.products.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="text-gray-500 hover:text-gold-600 transition-colors text-sm">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <Kicker>Company</Kicker>
            <ul className="mt-4 space-y-3">
              {COMPANY_INFO.footerLinks.company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-500 hover:text-gold-600 transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <Kicker>Contact</Kicker>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-gold-600 mt-0.5 shrink-0" size={14} />
                <span className="text-gray-500 text-sm leading-relaxed">
                  {a.street}
                  <br />
                  {a.city}, {a.state} — {a.pincode}, {a.country}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-gold-600 shrink-0" size={14} />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-gray-500 hover:text-gold-600 transition-colors text-sm"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <Link
                  href="/b2b-enquiry"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-700 text-white rounded-full text-sm font-semibold hover:bg-primary-800 transition-colors"
                >
                  <FaWhatsapp size={14} /> Send Enquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-14 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs md:text-sm">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {COMPANY_INFO.footerLinks.support.slice(0, 4).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-gray-400 hover:text-gold-600 transition-colors text-xs md:text-sm"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
