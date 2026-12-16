import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import ReviewsPageClient from '@/components/reviews/ReviewsPageClient'
import { PageHeader } from '@/components/luxury/primitives'
import { COMPANY_INFO } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Customer Reviews & Ratings',
  description: `Read genuine customer reviews and ratings for ${COMPANY_INFO.name} herbal products. Verified feedback from customers, with average ratings per product.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/reviews`,
  },
  // No index: the homepage section + product pages already carry the
  // review-related SEO. This avoids duplicate indexable review content
  // across URLs while the page stays linkable and crawlable for follow.
  robots: { index: false, follow: true },
}

export default function ReviewsPage() {
  return (
    <main>
      <Navbar />
      <PageHeader
        dark
        crumbs={['Home', 'Reviews']}
        kicker="Testimonials"
        title="Customer Reviews"
        subtitle="Genuine feedback from customers who use our herbal products. We publish only verified, approved reviews."
      />

      <div>
        <section className="py-16 bg-ivory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ReviewsPageClient />
          </div>
        </section>
      </div>
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
