import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { COMPANY_INFO } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Return & Refund Policy',
  description: `Return and refund policy of ${COMPANY_INFO.name}. Learn about our return terms for B2B orders.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/returns`,
  },
}

export default function ReturnsPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Return & Refund Policy
            </h1>
            <p className="text-gray-600">Last updated: December 2024</p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
            <h2>1. Returns</h2>
            <p>
              Since {COMPANY_INFO.name} operates primarily as a B2B supplier, returns are subject to the terms agreed upon at the time of order confirmation. Products may be eligible for return only if they arrive damaged, defective, or incorrect.
            </p>

            <h2>2. Return Request</h2>
            <p>
              To initiate a return, please contact us within 7 days of receiving the shipment. Please provide your order details, product information, and photos of the issue.
            </p>

            <h2>3. Condition of Returns</h2>
            <p>
              Products must be returned in their original packaging and unused condition. Returns that do not meet these criteria may not be accepted.
            </p>

            <h2>4. Refunds</h2>
            <p>
              Approved returns will be refunded within 15–30 business days. Refunds will be issued to the original payment method. Shipping charges are generally non-refundable unless the return is due to our error.
            </p>

            <h2>5. Damaged Products</h2>
            <p>
              If you receive a damaged product, please notify us immediately with photographic evidence. We will work with you to arrange a replacement or refund.
            </p>

            <h2>6. Non-Returnable Items</h2>
            <p>
              Products that have been opened, used, or damaged due to mishandling after delivery are not eligible for return.
            </p>

            <h2>7. Contact</h2>
            <p>
              For return and refund inquiries, please contact us at{' '}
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
