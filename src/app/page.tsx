import type { Metadata } from 'next'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { COMPANY_INFO } from '@/lib/company'

// LUXURY "HERITAGE BOTANICAL" HOMEPAGE (e-commerce Phase 3/4)
//
// Premium frame + signature commerce sections live under
// src/components/luxury/. The mid-page content sections (Why Choose Us,
// Certifications, Marketplace, Customer Reviews, B2B, Instagram, CTA) are
// the existing components — kept intact so no SEO content is lost.
//
// ROLLBACK: delete src/components/luxury/ and restore this file to its
// pre-luxury version (git revert of the commit that introduced it).

import LuxuryHeader from '@/components/luxury/LuxuryHeader'
import LuxuryHero from '@/components/luxury/LuxuryHero'
import ShopByCategory from '@/components/luxury/ShopByCategory'
import BestSellers from '@/components/luxury/BestSellers'
import LuxuryFooter from '@/components/luxury/LuxuryFooter'
import WelcomePopup from '@/components/luxury/WelcomePopup'
import BrandIntro from '@/components/sections/BrandIntro'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import QualityManufacturingStrip from '@/components/sections/QualityManufacturingStrip'
import CertificationLogos from '@/components/sections/CertificationLogos'
import MarketplaceAvailability from '@/components/sections/MarketplaceAvailability'
import CustomerReviews from '@/components/sections/CustomerReviews'
import B2BEnquiryCTA from '@/components/sections/B2BEnquiryCTA'
import InstagramFeed from '@/components/sections/InstagramFeed'
import CTASection from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: `${COMPANY_INFO.name} | Premium Herbal Products & Natural Wellness`,
  description: `${COMPANY_INFO.name} is a manufacturer and exporter of premium herbal powders, Ayurvedic ingredients and natural personal-care products. Trusted B2C, B2B, wholesale and export partner.`,
  keywords: ['Herbal Products Company', 'Neem Powder Supplier', 'Ashwagandha Powder', 'Natural Herbal Products', 'Ayurvedic Herbal Ingredients', 'Herbal Powder Wholesale', 'Bulk Herbal Products Supplier', 'Herbal Products Exporter'],
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com',
  },
}

export default function Home() {
  return (
    <main>
      <LuxuryHeader />
      <LuxuryHero />
      <BrandIntro />
      <ShopByCategory />
      <BestSellers />
      <WhyChooseUs />
      <QualityManufacturingStrip />
      <CertificationLogos />
      <MarketplaceAvailability />
      <CustomerReviews />
      <B2BEnquiryCTA />
      <InstagramFeed />
      <CTASection />
      <LuxuryFooter />
      <WhatsAppFloat />
      <WelcomePopup />
    </main>
  )
}
