'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa'
import { COMPANY_INFO } from '@/lib/company'

export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-12 md:py-20">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Nature's Goodness,<br />Delivered with<br />Quality
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              {COMPANY_INFO.name} — Your trusted partner for premium herbal powders, Ayurvedic ingredients, and natural wellness products. Serving B2B, wholesale, and export markets worldwide.
            </p>
            <div className="flex flex-wrap gap-4">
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

          {/* Right Content - Product Image */}
          <div className="order-1 lg:order-2">
            <div className="relative w-full aspect-square max-w-lg mx-auto lg:max-w-none">
              <Image
                src="/images/hero-main.webp"
                alt="Coleus Herbs Product Range"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 80vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
