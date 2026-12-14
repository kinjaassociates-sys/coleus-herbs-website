import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import EnquiryForm from '@/components/forms/EnquiryForm'
import CTASection from '@/components/sections/CTASection'
import BulkPricingTable from '@/components/sections/BulkPricingTable'
import { COMPANY_INFO } from '@/lib/company'
import { FaGlobeAmericas, FaShip, FaFileExport, FaShieldAlt } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Export & International Business',
  description: `${COMPANY_INFO.name} offers herbal product export services. We supply premium herbal powders and Ayurvedic ingredients to international markets with full documentation.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/export`,
  },
}

const exportServices = [
  {
    icon: FaGlobeAmericas,
    title: 'Global Reach',
    description: 'Serving clients across multiple countries with reliable export services and international shipping solutions.',
  },
  {
    icon: FaShip,
    title: 'International Shipping',
    description: 'Complete logistics support for international shipments including documentation, customs clearance, and freight forwarding.',
  },
  {
    icon: FaFileExport,
    title: 'Export Documentation',
    description: 'Full documentation support including phytosanitary certificates, bill of lading, commercial invoices, and certificate of analysis.',
  },
  {
    icon: FaShieldAlt,
    title: 'Quality Compliance',
    description: 'Products meet international quality and safety standards with proper lab testing and certification.',
  },
]

export default function ExportPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Export & International Business
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Your reliable partner for herbal product exports. Quality products, complete documentation, and timely delivery worldwide.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {exportServices.map((service) => (
                <div key={service.title} className="card p-8 text-center">
                  <div className="w-14 h-14 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-5">
                    <service.icon className="text-primary-600 text-2xl" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bulk Pricing Tiers */}
        <BulkPricingTable />

        <section className="py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2 text-center">
                Export Enquiry Form
              </h2>
              <p className="text-gray-600 text-center mb-8">
                Interested in importing our products? Fill out the form below and our export team will assist you.
              </p>
              <EnquiryForm />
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
