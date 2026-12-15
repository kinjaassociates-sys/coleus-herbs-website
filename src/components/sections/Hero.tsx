'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FaCheck } from 'react-icons/fa'

// Trust points — exact copy from the approved hero spec.
const trustPoints = ['100% Organic & Vegan', 'No Additives', 'Premium Quality']

export default function Hero() {
  return (
    <section className="relative bg-cream overflow-hidden">
      {/* Soft botanical accent wash (matches the reference's ivory + sage theme) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-nature-100/70 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-24 w-96 h-96 bg-nature-100/60 rounded-full blur-3xl" />
        <div className="absolute top-8 right-8 text-7xl md:text-9xl opacity-[0.08] select-none">🌿</div>
        <div className="absolute bottom-8 left-8 text-7xl md:text-9xl opacity-[0.08] select-none">☘️</div>
      </div>

      {/* Fixed navbar offset */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-32 pb-12 md:pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left — text + CTA (exact approved copy) */}
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-5">
              100% Pure &amp; Natural <span className="text-primary-700">Ayurvedic Herbage</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6 max-w-xl">
              Nurturing Wellness with the Finest Traditional Herbal Powders, Extracts &amp; Natural Care
            </p>

            {/* Trust points */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mb-8">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                    <FaCheck size={11} className="text-white" />
                  </span>
                  <span className="text-sm font-medium text-gray-700">{point}</span>
                </div>
              ))}
            </div>

            {/* CTAs — both fully functional */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="#featured"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary-700 hover:bg-primary-800 text-white font-semibold text-sm md:text-base shadow-lg shadow-primary-700/20 transition-colors"
              >
                Explore Our Range
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border-2 border-primary-700 text-primary-800 hover:bg-primary-50 font-semibold text-sm md:text-base transition-colors"
              >
                Shop Now
              </Link>
            </div>
          </div>

          {/* Right — product showcase (cropped 1:1 from the approved reference image) */}
          <div className="order-1 lg:order-2">
            <div className="relative w-full aspect-[834/733]">
              <Image
                src="/images/hero-showcase.webp"
                alt="COLEUS Herbs product range — herbal powders, extracts, charcoal face wash, hair color, body lotion and marigold cones"
                width={834}
                height={733}
                priority
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
