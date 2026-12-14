import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import EnquiryForm from '@/components/forms/EnquiryForm'
import CTASection from '@/components/sections/CTASection'
import BulkPricingTable from '@/components/sections/BulkPricingTable'
import { COMPANY_INFO } from '@/lib/company'
import { FaBolt, FaTags, FaTruck, FaHandshake } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'B2B & Wholesale Enquiry',
  description: `Bulk orders, wholesale partnerships, private label, distributor and retailer enquiries. ${COMPANY_INFO.name} supports B2B and wholesale business partnerships.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/b2b-enquiry`,
  },
}

const b2bServices = [
  {
    icon: FaTags,
    title: 'Bulk Orders & Wholesale',
    description: 'Competitive pricing for bulk and wholesale orders with flexible minimum order quantities.',
  },
  {
    icon: FaBolt,
    title: 'Private Label',
    description: 'Custom branding and private label solutions for your brand with flexible packaging options.',
  },
  {
    icon: FaHandshake,
    title: 'Distributor Partnerships',
    description: 'Become an authorized distributor or retailer and grow your business with our premium product range.',
  },
  {
    icon: FaTruck,
    title: 'Reliable Delivery',
    description: 'Timely and reliable delivery across India and international markets with full tracking support.',
  },
]

export default function B2BEnquiryPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              B2B & Wholesale Enquiry
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Partner with us for bulk orders, wholesale pricing, private labels, and distribution opportunities.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {b2bServices.map((service) => (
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

        {/* Enquiry Form */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2 text-center">
                Submit Your Enquiry
              </h2>
              <p className="text-gray-600 text-center mb-8">
                Fill out the form below and our team will get back to you within 24 hours.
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
