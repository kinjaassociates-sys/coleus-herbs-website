'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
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
        {/* Hero Main Product Image - Centered */}
        <div className="py-12">
          <div className="relative w-full max-w-4xl mx-auto">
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
    </section>
  )
}
