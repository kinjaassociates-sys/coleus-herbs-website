import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { COMPANY_INFO } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Terms and conditions for ${COMPANY_INFO.name}. Please read before using our website or services.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/terms`,
  },
}

export default function TermsPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Terms & Conditions
            </h1>
            <p className="text-gray-600">Last updated: December 2024</p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please do not use this website.
            </p>

            <h2>2. Products & Services</h2>
            <p>
              {COMPANY_INFO.name} provides herbal products and natural ingredients for B2B, wholesale, and export purposes. Product information on this website is for reference only. Specifications, availability, and pricing are subject to change.
            </p>

            <h2>3. Enquiries & Orders</h2>
            <p>
              Enquiries submitted through this website do not constitute binding orders. All orders are subject to confirmation, availability, and agreed pricing. Minimum order quantities may apply.
            </p>

            <h2>4. Pricing</h2>
            <p>
              Prices displayed on this website are indicative and may vary based on order quantity, specifications, and market conditions. Final pricing will be confirmed at the time of order placement.
            </p>

            <h2>5. Intellectual Property</h2>
            <p>
              All content on this website, including text, images, logos, and design, is the property of {COMPANY_INFO.name} and is protected by copyright laws.
            </p>

            <h2>6. Limitation of Liability</h2>
            <p>
              {COMPANY_INFO.name} shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of this website or our products.
            </p>

            <h2>7. Governing Law</h2>
            <p>
              These terms are governed by and construed in accordance with the laws of India. Any disputes shall be subject to the jurisdiction of courts in India.
            </p>

            <h2>8. Contact</h2>
            <p>
              For questions about these Terms, please contact us at{' '}
              <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>.
            </p>
          </div>
        </section>
      </div>
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
