'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FaLeaf, FaWhatsapp, FaArrowRight } from 'react-icons/fa'
import { COMPANY_INFO } from '@/lib/company'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-nature-50 via-white to-primary-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl md:text-8xl">🌿</div>
        <div className="absolute top-20 right-10 text-5xl md:text-7xl">🍃</div>
        <div className="absolute bottom-10 left-1/4 text-6xl md:text-8xl">🌱</div>
        <div className="absolute bottom-20 right-1/3 text-5xl md:text-7xl">☘️</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Badge */}
        <div className="flex justify-center pt-8 pb-4">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full">
            <FaLeaf size={14} />
            <span className="text-sm font-medium">Trusted Herbal Products Supplier</span>
          </div>
        </div>

        {/* Hero Text Content */}
        <div className="text-center max-w-4xl mx-auto mb-6">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight">
            {COMPANY_INFO.tagline}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
            {COMPANY_INFO.name} — Your trusted partner for premium herbal powders, Ayurvedic ingredients, and natural wellness products. Serving B2B, wholesale, and export markets worldwide.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/products" className="btn-primary">
              Explore Products
              <FaArrowRight className="ml-2" size={16} />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Us
            </Link>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20${COMPANY_INFO.name},%20I%20would%20like%20a%20quote.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <FaWhatsapp className="mr-2" size={18} />
              Get a Quote
            </a>
          </div>
        </div>

        {/* Full Width Banner Image */}
        <div className="relative w-full mb-8">
          <div className="relative w-full aspect-[16/9] md:aspect-[2/1] rounded-2xl overflow-hidden">
            <Image
              src="/images/hero-banner.webp"
              alt="Coleus Herbs Product Range"
              fill
              priority
              className="object-contain bg-white"
              sizes="100vw"
            />
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-gray-600 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary-600 font-bold text-xs">✓</span>
            </div>
            <span>Premium Quality</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary-600 font-bold text-xs">✓</span>
            </div>
            <span>B2B & Export Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary-600 font-bold text-xs">✓</span>
            </div>
            <span>100% Natural</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="flex justify-center pb-8">
        <div className="w-8 h-12 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-gray-400 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
