import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import CTASection from '@/components/sections/CTASection'
import { COMPANY_INFO } from '@/lib/company'
import { FaCheckCircle, FaFlask, FaCertificate, FaMicroscope } from 'react-icons/fa'

export const metadata: Metadata = {
  title: `Our Quality | ${COMPANY_INFO.name}`,
  description: `${COMPANY_INFO.name} maintains the highest quality standards for all herbal products. Learn about our quality assurance process and commitment to purity.`,
}

const qualityChecks = [
  {
    icon: FaMicroscope,
    title: 'Source Verification',
    description: 'Every batch of raw materials is tested for purity, authenticity, and contamination before processing begins.',
  },
  {
    icon: FaFlask,
    title: 'Processing Standards',
    description: 'Our processing follows strict hygiene and quality protocols to preserve the natural goodness of each ingredient.',
  },
  {
    icon: FaCheckCircle,
    title: 'Quality Testing',
    description: 'Each finished product undergoes comprehensive testing to ensure it meets our quality specifications.',
  },
  {
    icon: FaCertificate,
    title: 'Documentation',
    description: 'Complete documentation including material data sheets, test reports, and batch traceability for every shipment.',
  },
]

export default function QualityPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Our Quality Commitment
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quality is at the heart of everything we do. From sourcing to delivery, we maintain rigorous quality standards to ensure every product meets your expectations.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {qualityChecks.map((item, index) => (
                <div key={item.title} className="card p-8 text-center">
                  <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-5">
                    <item.icon className="text-primary-600 text-2xl" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-heading text-center mb-12">Our Quality Process</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Sourcing',
                  description: 'We carefully select our raw materials from trusted and verified sources, ensuring the finest quality herbal ingredients.',
                },
                {
                  step: '02',
                  title: 'Processing',
                  description: 'Our processing follows strict quality protocols, using modern equipment while maintaining traditional methods.',
                },
                {
                  step: '03',
                  title: 'Testing & Dispatch',
                  description: 'Every batch is tested and documented before dispatch, ensuring you receive only the highest quality products.',
                },
              ].map((step) => (
                <div key={step.step} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                  <div className="text-5xl font-bold text-primary-100 mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
