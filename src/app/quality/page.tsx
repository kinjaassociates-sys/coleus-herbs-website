import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import CertificationsSlider from '@/components/sections/CertificationsSlider'
import CTASection from '@/components/sections/CTASection'
import { COMPANY_INFO } from '@/lib/company'
import { FaCheckCircle, FaLeaf, FaFlask, FaShieldAlt } from 'react-icons/fa'

export const metadata: Metadata = {
  title: `Our Quality | ${COMPANY_INFO.name}`,
  description: `At ${COMPANY_INFO.name}, quality is our top priority. Learn about our quality control process, certifications, and commitment to excellence in herbal products.`,
}

export default function QualityPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Our Quality Commitment
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Uncompromising quality standards ensure that every COLEUS HERBS product meets the highest benchmarks of purity, safety, and efficacy.
            </p>
          </div>
        </div>
      </section>

      {/* Quality Pillars */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: FaLeaf,
                title: '100% Natural',
                description: 'Sourced directly from certified organic farms and trusted growers.',
              },
              {
                icon: FaFlask,
                title: 'Lab Tested',
                description: 'Every batch undergoes rigorous laboratory testing for purity and potency.',
              },
              {
                icon: FaShieldAlt,
                title: 'Safety Certified',
                description: 'FSSAI, ISO, HACCP, GMP, and organic certifications ensure compliance.',
              },
              {
                icon: FaCheckCircle,
                title: 'Quality Assured',
                description: 'Stringent quality control at every step from sourcing to delivery.',
              },
            ].map((pillar) => (
              <div key={pillar.title} className="card p-6 text-center">
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <pillar.icon className="text-primary-600 text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{pillar.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Slider */}
      <CertificationsSlider />

      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
