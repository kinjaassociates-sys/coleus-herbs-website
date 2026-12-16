import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import Hero from '@/components/sections/Hero'
import BrandIntro from '@/components/sections/BrandIntro'
import ProductCategories from '@/components/sections/ProductCategories'
import FeaturedProducts from '@/components/sections/FeaturedProducts'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import QualityManufacturingStrip from '@/components/sections/QualityManufacturingStrip'
import CertificationLogos from '@/components/sections/CertificationLogos'
import MarketplaceAvailability from '@/components/sections/MarketplaceAvailability'
import CustomerReviews from '@/components/sections/CustomerReviews'
import B2BEnquiryCTA from '@/components/sections/B2BEnquiryCTA'
import InstagramFeed from '@/components/sections/InstagramFeed'
import CTASection from '@/components/sections/CTASection'
import { COMPANY_INFO } from '@/lib/company'

export const metadata: Metadata = {
  title: `${COMPANY_INFO.name} | Premium Herbal Products & Natural Wellness`,
  description: `${COMPANY_INFO.name} is a manufacturer and exporter of premium herbal powders, Ayurvedic ingredients and natural personal-care products. Trusted B2B, wholesale and export partner.`,
  keywords: ['Herbal Products Company', 'Neem Powder Supplier', 'Ashwagandha Powder', 'Natural Herbal Products', 'Ayurvedic Herbal Ingredients', 'Herbal Powder Wholesale', 'Bulk Herbal Products Supplier', 'Herbal Products Exporter'],
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com',
  },
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BrandIntro />
      <ProductCategories />
      <FeaturedProducts />
      <WhyChooseUs />
      <QualityManufacturingStrip />
      <CertificationLogos />
      <MarketplaceAvailability />
      <CustomerReviews />
      <B2BEnquiryCTA />
      <InstagramFeed />
      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
