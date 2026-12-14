import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import ProductSlider from '@/components/sections/ProductSlider'
import { COMPANY_INFO } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Our Products',
  description: `Browse our complete range of premium herbal products including Neem Powder, Ashwagandha Powder, Amla Powder, Moringa Powder, Tulsi Powder, and more. B2B and wholesale supplier.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/products`,
  },
}

export default function ProductsPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Our Products
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our complete range of premium herbal powders, Ayurvedic ingredients, and natural wellness products. All products available for bulk orders and export.
            </p>
          </div>
        </section>
        <ProductSlider />
      </div>
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
