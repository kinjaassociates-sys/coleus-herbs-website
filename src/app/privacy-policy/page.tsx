import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { PageHeader } from '@/components/luxury/primitives'
import { COMPANY_INFO } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy policy of ${COMPANY_INFO.name}. Learn how we collect, use, and protect your personal information.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/privacy-policy`,
  },
}

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Navbar />
      <PageHeader
        dark
        crumbs={['Home', 'Privacy Policy']}
        kicker="Your Data"
        title="Privacy Policy"
        subtitle="Last updated: December 2024"
      />

      <div>
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
            <h2>1. Introduction</h2>
            <p>
              {COMPANY_INFO.name} (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>

            <h2>2. Information We Collect</h2>
            <p>We may collect personal information such as:</p>
            <ul>
              <li>Name, email address, phone number (when submitted via enquiry forms)</li>
              <li>Company name and business details</li>
              <li>Product interests and enquiry details</li>
              <li>Website usage data and analytics</li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to your enquiries and provide requested information</li>
              <li>Process and manage business communications</li>
              <li>Improve our website and services</li>
              <li>Send relevant updates about our products and services</li>
            </ul>

            <h2>4. Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.
            </p>

            <h2>5. Third-Party Services</h2>
            <p>
              Our website may contain links to third-party services (such as WhatsApp). We are not responsible for the privacy practices of these services.
            </p>

            <h2>6. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at{' '}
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
