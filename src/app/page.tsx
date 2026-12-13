import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import Hero from '@/components/sections/Hero'
import FeaturedProducts from '@/components/sections/FeaturedProducts'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import CTASection from '@/components/sections/CTASection'
import { COMPANY_INFO } from '@/lib/company'

export const metadata: Metadata = {
  title: `${COMPANY_INFO.name} | Premium Herbal Products & Natural Wellness`,
  description: `${COMPANY_INFO.name} is a leading supplier of premium herbal products including Neem Powder, Ashwagandha Powder, Amla Powder, Moringa Powder, and other Ayurvedic ingredients. Trusted B2B supplier and exporter.`,
  keywords: ['Herbal Products Company', 'Neem Powder Supplier', 'Ashwagandha Powder', 'Natural Herbal Products', 'Ayurvedic Herbal Ingredients', 'Herbal Powder Wholesale', 'Bulk Herbal Products Supplier', 'Herbal Products Exporter'],
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <WhyChooseUs />
      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
