import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import CTASection from '@/components/sections/CTASection'
import { COMPANY_INFO } from '@/lib/company'
import { FaIndustry, FaCogs, FaLeaf } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Manufacturing',
  description: `Learn about ${COMPANY_INFO.name}'s manufacturing and processing capabilities for herbal products.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/manufacturing`,
  },
}

export default function ManufacturingPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Our Manufacturing & Processing
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combining traditional wisdom with modern processing technology to deliver premium quality herbal products.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: FaLeaf,
                  title: 'Premium Sourcing',
                  description: 'We source the finest quality raw herbs from trusted agricultural regions, ensuring natural growth, proper harvesting, and careful selection.',
                },
                {
                  icon: FaCogs,
                  title: 'Modern Processing',
                  description: 'Our processing unit uses state-of-the-art equipment while adhering to good manufacturing practices to ensure purity and consistency.',
                },
                {
                  icon: FaIndustry,
                  title: 'Quality Packaging',
                  description: 'Products are packaged using food-grade materials in various sizes, ensuring freshness and shelf-life for domestic and export markets.',
                },
              ].map((item) => (
                <div key={item.title} className="card p-8 text-center">
                  <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-5">
                    <item.icon className="text-primary-600 text-3xl" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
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
