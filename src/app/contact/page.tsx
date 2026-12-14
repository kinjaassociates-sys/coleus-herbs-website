import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import EnquiryForm from '@/components/forms/EnquiryForm'
import CTASection from '@/components/sections/CTASection'
import { COMPANY_INFO } from '@/lib/company'
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaClock } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Get in touch with ${COMPANY_INFO.name} for herbal product enquiries, B2B partnerships, wholesale orders, and export queries.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/contact`,
  },
}

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              We would love to hear from you. Reach out for product enquiries, partnerships, or any questions.
            </p>
          </div>
        </section>

        {/* Contact Cards */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: FaEnvelope,
                  title: 'Email',
                  value: COMPANY_INFO.email,
                  href: `mailto:${COMPANY_INFO.email}`,
                  internal: false,
                },
                {
                  icon: FaWhatsapp,
                  title: 'Quick Enquiry',
                  value: 'B2B Enquiry Form',
                  href: '/b2b-enquiry',
                  internal: true,
                },
                {
                  icon: FaMapMarkerAlt,
                  title: 'Office',
                  value: `${COMPANY_INFO.address.city}, ${COMPANY_INFO.address.country}`,
                  href: '#map',
                  internal: true,
                },
                {
                  icon: FaClock,
                  title: 'Business Hours',
                  value: COMPANY_INFO.businessHours,
                  href: null,
                  internal: false,
                },
              ].map((contact) => (
                <div key={contact.title} className="card p-6 text-center group">
                  <div className="w-14 h-14 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4">
                    <contact.icon className="text-primary-600 text-xl" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{contact.title}</h3>
                  {contact.href ? (
                    <a
                      href={contact.href}
                      {...(contact.href.startsWith('mailto:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-sm text-gray-600 hover:text-primary-600 transition-colors break-all"
                    >
                      {contact.value}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-600">{contact.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry Form */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2 text-center">
                Send Us an Enquiry
              </h2>
              <p className="text-gray-600 text-center mb-8">
                Fill out the form below and our team will respond promptly.
              </p>
              <EnquiryForm />
            </div>
          </div>
        </section>

        {/* Locations */}
        <section id="map" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-heading text-center mb-8">Our Locations</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Corporate / Head Office */}
              <div className="card p-6">
                <h3 className="font-semibold text-gray-900 mb-4">{COMPANY_INFO.corporateOfficeLabel}</h3>
                <div className="space-y-1 text-gray-600 text-sm leading-relaxed">
                  <p>{COMPANY_INFO.address.street}</p>
                  <p>{COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} - {COMPANY_INFO.address.pincode}</p>
                  <p>{COMPANY_INFO.address.country}</p>
                </div>
              </div>
              {/* Manufacturing Plant / Facility */}
              <div className="card p-6">
                <h3 className="font-semibold text-gray-900 mb-4">{COMPANY_INFO.plantAddress.label}</h3>
                <div className="space-y-1 text-gray-600 text-sm leading-relaxed">
                  <p>{COMPANY_INFO.plantAddress.location}</p>
                </div>
              </div>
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
