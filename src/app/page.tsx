import type { Metadata } from 'next'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { COMPANY_INFO } from '@/lib/company'

// LUXURY "HERITAGE BOTANICAL" HOMEPAGE — premium storefront (Phase 5)
//
// Two design references combined:
//   • VAHDAM — the premium visual design (forest-green / ivory / gold, serif
//     type, generous spacing, cinematic hero + section bands).
//   • AMAN HERBALS — the e-commerce homepage structure (category browsing,
//     carousels, featured collections, testimonials, B2B).
//
// The premium frame + commerce sections live under src/components/luxury/ and
// src/components/sections/ (the mid-page content sections, kept so no SEO
// content is lost). Rollback = revert this file + delete the new luxury files.
//
// 15 sections, in order:
//   1 Announcement bar  · 2 Premium header + mega menu  · 3 Hero
//   4 Shop by Category  · 5 Most Loved  · 6 Best Sellers  · 7 Featured
//   Collections  · 8 Promotional Banner  · 9 Why Choose  · 10 About Our Brand
//   11 Ingredients & Quality  · 12 Testimonials  · 13 B2B/Wholesale/Private
//   Label  · 14 Newsletter  · 15 Premium Footer

import LuxuryHeader from '@/components/luxury/LuxuryHeader'
import LuxuryHero from '@/components/luxury/LuxuryHero'
import ShopByCategory from '@/components/luxury/ShopByCategory'
import MostLoved from '@/components/luxury/MostLoved'
import MostLovedProducts from '@/components/luxury/MostLovedProducts'
import BestSellers from '@/components/luxury/BestSellers'
import FeaturedCollections from '@/components/luxury/FeaturedCollections'
import PromoBanner from '@/components/luxury/PromoBanner'
import BrandIntro from '@/components/sections/BrandIntro'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import QualityManufacturingStrip from '@/components/sections/QualityManufacturingStrip'
import CustomerReviews from '@/components/sections/CustomerReviews'
import B2BEnquiryCTA from '@/components/sections/B2BEnquiryCTA'
import Newsletter from '@/components/luxury/Newsletter'
import LuxuryFooter from '@/components/luxury/LuxuryFooter'
import WelcomePopup from '@/components/luxury/WelcomePopup'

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
      {/* 1 + 2 */}
      <LuxuryHeader />

      {/* 3 */}
      <LuxuryHero />

      {/* 3a — NEW: "Most Loved Products" carousel, immediately below the Hero
          (self-contained; all other sections keep their order unchanged) */}
      <MostLovedProducts />

      {/* 4 */}
      <ShopByCategory />

      {/* 5 */}
      <MostLoved />

      {/* 6 */}
      <BestSellers />

      {/* 7 */}
      <FeaturedCollections />

      {/* 8 */}
      <PromoBanner />

      {/* 9 */}
      <WhyChooseUs />

      {/* 10 */}
      <BrandIntro />

      {/* 11 */}
      <QualityManufacturingStrip />

      {/* 12 */}
      <CustomerReviews />

      {/* 13 */}
      <B2BEnquiryCTA />

      {/* 14 */}
      <Newsletter />

      {/* 15 */}
      <LuxuryFooter />

      <WhatsAppFloat />
      <WelcomePopup />
    </main>
  )
}
