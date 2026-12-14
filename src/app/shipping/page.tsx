import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { COMPANY_INFO } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy',
  description: `Shipping and delivery policy of ${COMPANY_INFO.name}. Learn about our shipping options, timelines, and terms.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/shipping`,
  },
}

export default function ShippingPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Shipping & Delivery Policy
            </h1>
            <p className="text-gray-600">Last updated: December 2024</p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
            <h2>1. Domestic Shipping</h2>
            <p>
              We ship our products across India through trusted logistics partners. Delivery timelines vary based on location and product availability. Typical delivery time is 5–10 business days after order confirmation.
            </p>

            <h2>2. International Shipping</h2>
            <p>
              We export our products to various countries worldwide. International shipping timelines typically range from 15–30 business days, depending on the destination country and customs clearance.
            </p>

            <h2>3. Shipping Charges</h2>
            <p>
              Shipping charges are calculated based on order weight, dimensions, and destination. Freight charges will be communicated and confirmed at the time of order confirmation.
            </p>

            <h2>4. Order Processing</h2>
            <p>
              Orders are typically processed within 2–5 business days after confirmation. We will notify you once your order has been dispatched with tracking information.
            </p>

            <h2>5. Delivery Address</h2>
            <p>
              Please ensure the delivery address provided is accurate and complete. We are not responsible for delivery failures due to incorrect address information.
            </p>

            <h2>6. Risk of Loss</h2>
            <p>
              Risk of loss or damage passes to the buyer upon delivery to the carrier. We recommend inspecting all shipments upon receipt.
            </p>

            <h2>7. Contact for Shipping</h2>
            <p>
              For shipping-related queries, please contact us at{' '}
              <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a> or via our <Link href="/b2b-enquiry">B2B Enquiry</Link> form.
            </p>
          </div>
        </section>
      </div>
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
