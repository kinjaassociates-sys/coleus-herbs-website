'use client'

import Image from 'next/image'
import { FaShieldAlt } from 'react-icons/fa'
import { Kicker, GoldDivider } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

const certificationSets = [
  '/images/logos/certifications-1.png',
  '/images/logos/certifications-2.png',
]

export default function CertificationLogos() {
  return (
    <section className="py-16 md:py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-4 mb-12">
          <Kicker>Quality Standards</Kicker>
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900 text-center">
            Certification marks from our manufacturing &amp; export operations
          </h2>
          <GoldDivider />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certificationSets.map((src, idx) => (
            <Reveal key={idx} delay={idx * 0.06}>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center justify-center h-full hover:border-gold-300 hover:shadow-sm transition-all duration-300">
                <div className="relative w-full max-w-2xl">
                  <Image
                    src={src}
                    alt={`Certification logos set ${idx + 1}`}
                    width={1200}
                    height={600}
                    className="w-full h-auto object-contain"
                    priority={idx === 0}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="flex justify-center mt-8">
          <p className="inline-flex items-center gap-2 text-xs text-gray-500">
            <FaShieldAlt className="text-gold-600" size={13} />
            Documented good-manufacturing practices across every batch.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
