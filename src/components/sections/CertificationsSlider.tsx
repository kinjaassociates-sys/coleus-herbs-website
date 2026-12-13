'use client'

import { useState, useRef, useCallback } from 'react'
import Image from 'next/image'

const certifications = [
  {
    title: 'FSSAI from Govt. of India',
    description: 'Ensures food safety standards and compliance for edible henna and herbal products.',
    image: '/images/certifications/cert-1.png',
  },
  {
    title: 'HENNAHUB Udyam Registration Certificate',
    description: 'Recognizes our business as a registered MSME unit in India.',
    image: '/images/certifications/cert-2.png',
  },
  {
    title: 'HennaHub ISO 9001 Certificate',
    description: 'Indicates our compliance with international quality management standards.',
    image: '/images/certifications/cert-3.png',
  },
  {
    title: 'Hennahub HACCP Certificate',
    description: 'Ensures food safety and hygiene throughout our manufacturing processes.',
    image: '/images/certifications/cert-1.png',
  },
  {
    title: 'Hennahub Organic Certificate',
    description: 'Certifies that our products are free from synthetic chemicals and pesticides.',
    image: '/images/certifications/cert-2.png',
  },
  {
    title: 'HENNAHUB INDIA GMP Certificate',
    description: 'Confirms adherence to Good Manufacturing Practices for product safety and consistency.',
    image: '/images/certifications/cert-3.png',
  },
  {
    title: 'Hennahub India Metrology Certificate',
    description: 'Ensures accuracy in weight and measurement compliance.',
    image: '/images/certifications/cert-1.png',
  },
  {
    title: 'Hennahub Udhyog Adhar From Govt of India',
    description: 'Recognizes our business under the Indian MSME sector.',
    image: '/images/certifications/cert-2.png',
  },
  {
    title: 'FIEO Registration Cum Membership Certificate',
    description: 'Endorses our eligibility as a registered Indian exporter.',
    image: '/images/certifications/cert-3.png',
  },
  {
    title: 'Hennahub Phyto Certificate',
    description: 'Confirms compliance with plant health and quarantine regulations.',
    image: '/images/certifications/cert-1.png',
  },
  {
    title: 'HENNAHUB cGMP 22716:2007',
    description: 'Ensures adherence to cosmetic Good Manufacturing Practices.',
    image: '/images/certifications/cert-2.png',
  },
  {
    title: 'Business Registration Number',
    description: 'Officially registers our company for legal business operations.',
    image: '/images/certifications/cert-3.png',
  },
]

export default function CertificationsSlider() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = useCallback(() => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
      setTimeout(checkScroll, 300)
    }
  }

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 via-white to-nature-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            Quality Assurance
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Our Certifications & Recognitions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Trusted certifications that validate our commitment to quality, safety, and international standards.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:text-primary-600 transition-colors -ml-4 hidden md:flex"
              aria-label="Scroll left"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:text-primary-600 transition-colors -mr-4 hidden md:flex"
              aria-label="Scroll right"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Certifications Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4 -mx-4 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onScroll={checkScroll}
          >
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-72 md:w-80 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Certificate Image */}
                <div className="relative w-full h-48 bg-gray-50 flex items-center justify-center p-6">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    width={200}
                    height={200}
                    className="object-contain max-h-full"
                  />
                </div>

                {/* Certificate Info */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile scroll hint */}
        <p className="text-center text-sm text-gray-400 mt-4 md:hidden">
          ← Swipe to see more certifications →
        </p>
      </div>
    </section>
  )
}
