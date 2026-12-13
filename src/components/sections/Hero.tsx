'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaLeaf, FaWhatsapp, FaArrowRight } from 'react-icons/fa'
import { COMPANY_INFO } from '@/lib/company'

const sliderImages = [
  { src: '/images/products/charcoal-face-wash.jpg', alt: 'Activated Charcoal Face Wash' },
  { src: '/images/products/hair-color.jpg', alt: 'Hair Color - Natural Brown' },
  { src: '/images/products/body-lotion.jpg', alt: 'Honey & Almonds Body Lotion' },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<number | null>(null)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const resetTimer = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length)
    }, 3000)
  }, [])

  useEffect(() => {
    resetTimer()
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [resetTimer])

  const goTo = (index: number) => {
    setCurrent(index)
    resetTimer()
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    resetTimer()
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrent((prev) => (prev + 1) % sliderImages.length)
      } else {
        setCurrent((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)
      }
    }
    resetTimer()
  }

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

        {/* Hero Main Product Image - Full Width */}
        <div className="relative w-full max-w-5xl mx-auto mb-10">
          <div className="relative w-full aspect-[16/9] md:aspect-[2/1] rounded-2xl overflow-hidden bg-white shadow-lg">
            <Image
              src="/images/hero-main.webp"
              alt="Coleus Herbs Product Range"
              fill
              priority
              className="object-contain p-4 md:p-8"
            />
          </div>
        </div>

        {/* Hero Text Content */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight">
            Nature's Goodness, Delivered with Quality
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

        {/* Auto-sliding Product Image Carousel */}
        <div className="pb-16">
          <div className="max-w-5xl mx-auto">
            <div
              className="relative overflow-hidden rounded-2xl"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {sliderImages.map((image, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="relative w-full aspect-[16/9] md:aspect-[3/1]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-contain bg-white"
                        sizes="100vw"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {sliderImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    current === index
                      ? 'bg-primary-600 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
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
