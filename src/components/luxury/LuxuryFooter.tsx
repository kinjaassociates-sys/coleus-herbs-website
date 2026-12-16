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

export default function LuxuryFooter() {
  const a = COMPANY_INFO.address
  return (
    <footer className="bg-primary-950 text-ivory relative overflow-hidden">
      {/* top gold hairline */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

      {/* ambient texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] select-none">
        <div className="absolute top-20 left-10 text-8xl">🌿</div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 relative bg-ivory/10 rounded-full flex items-center justify-center border border-gold-400/30">
                <Image
                  src={COMPANY_INFO.logo}
                  alt={COMPANY_INFO.name}
                  width={56}
                  height={56}
                  className="object-contain p-1.5"
                />
              </div>
              <div className="leading-tight">
                <h3 className="font-serif font-bold text-white text-lg">COLEUS HERBS</h3>
                <p className="text-[10px] tracking-[0.3em] text-gold-400 uppercase">Private Limited</p>
              </div>
            </div>
            <p className="text-ivory/60 mb-6 leading-relaxed text-sm">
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
                  className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-primary-950 transition-colors"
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
                  <Link href={p.href} className="text-ivory/60 hover:text-gold-300 transition-colors text-sm">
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
                  <Link href={l.href} className="text-ivory/60 hover:text-gold-300 transition-colors text-sm">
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
                <FaMapMarkerAlt className="text-gold-400 mt-0.5 shrink-0" size={14} />
                <span className="text-ivory/60 text-sm leading-relaxed">
                  {a.street}
                  <br />
                  {a.city}, {a.state} — {a.pincode}, {a.country}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-gold-400 shrink-0" size={14} />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-ivory/60 hover:text-gold-300 transition-colors text-sm"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <Link
                  href="/b2b-enquiry"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold-500 text-primary-950 rounded-full text-sm font-semibold hover:bg-gold-400 transition-colors"
                >
                  <FaWhatsapp size={14} /> Send Enquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-ivory/40 text-xs md:text-sm">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {COMPANY_INFO.footerLinks.support.slice(0, 4).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-ivory/40 hover:text-gold-300 transition-colors text-xs md:text-sm"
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
