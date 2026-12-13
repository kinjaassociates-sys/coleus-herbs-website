'use client'

import Image from 'next/image'

const certificationSets = [
  '/images/logos/certifications-1.png',
  '/images/logos/certifications-2.png',
]

export default function CertificationLogos() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            Trusted & Certified
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Certifications & Recognitions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Recognized by leading government bodies and international organizations for quality, safety, and export excellence.
          </p>
        </div>

        {/* Logo Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {certificationSets.map((src, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-2xl p-6 flex items-center justify-center"
            >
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
          ))}
        </div>

        {/* Trust Note */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            These certifications reflect our commitment to maintaining the highest standards in manufacturing, quality control, and export compliance.
          </p>
        </div>
      </div>
    </section>
  )
}
