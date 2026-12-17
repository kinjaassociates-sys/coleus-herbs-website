'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

const HERO_SLIDES = [
  { src: '/images/v16/hero-slide-1.webp', alt: 'COLEUS mixed product collection' },
  { src: '/images/v16/hero-slide-2.webp', alt: 'Rose Water Mist' },
  { src: '/images/v16/hero-slide-3.webp', alt: 'Natural Mehandi Cones' },
  { src: '/images/v16/hero-slide-4.webp', alt: 'Honey and Almond Body Lotion' },
  { src: '/images/v16/hero-slide-5.webp', alt: 'Botanical Hair Color' },
  { src: '/images/v16/hero-slide-6.webp', alt: 'Charcoal and Aloe Face Wash' },
  { src: '/images/v16/hero-slide-7.webp', alt: 'Kasturi Haldi Powder' },
  { src: '/images/v16/hero-slide-8.webp', alt: 'Sandalwood Powder' },
]

export default function V16Hero({ hidden }: { hidden: boolean }) {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const start = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrent((i) => (i + 1) % HERO_SLIDES.length)
    }, 4500)
  }, [])

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const go = useCallback(
    (n: number) => {
      setCurrent(((n % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length)
      start()
    },
    [start]
  )

  useEffect(() => {
    if (hidden) {
      stop()
    } else {
      start()
    }
    return stop
  }, [hidden, start, stop])

  if (hidden) return null

  return (
    <section className="hero relative bg-[#f5f1e7]" aria-label="Featured products">
      <div className="hero-stage relative" style={{ aspectRatio: '1344/756', overflow: 'hidden' }}>
        {HERO_SLIDES.map((slide, i) => (
          <img
            key={i}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-[650ms] ease-in-out ${
              i === current ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden={i !== current}
          />
        ))}
      </div>
      <button
        type="button"
        className="hero-arrow hero-prev absolute top-1/2 -translate-y-1/2 left-2.5 border-0 rounded-full bg-white/80 text-[#174b30] w-9 h-9 cursor-pointer text-2xl"
        onClick={() => go(current - 1)}
        aria-label="Previous slide"
      >
        &#8249;
      </button>
      <button
        type="button"
        className="hero-arrow hero-next absolute top-1/2 -translate-y-1/2 right-2.5 border-0 rounded-full bg-white/80 text-[#174b30] w-9 h-9 cursor-pointer text-2xl"
        onClick={() => go(current + 1)}
        aria-label="Next slide"
      >
        &#8250;
      </button>
      <div className="hero-nav absolute bottom-[3%] left-1/2 -translate-x-1/2 flex gap-[7px] bg-white/50 p-[6px_10px] rounded-full">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`w-[11px] h-[11px] border border-[#174b30] rounded-full p-0 cursor-pointer ${
              i === current ? 'bg-[#174b30]' : 'bg-white'
            }`}
            onClick={() => go(i)}
            aria-label={`Slide ${i + 1}`}
            aria-current={i === current ? 'true' : 'false'}
          />
        ))}
      </div>
    </section>
  )
}
