import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import ProductCatalog from '@/components/luxury/ProductCatalog'

export const metadata: Metadata = {
  title: 'Our Products',
  description: `Browse our complete range of premium herbal powders, Ayurvedic ingredients, and natural wellness products. B2B and wholesale supplier.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/products`,
  },
}

/**
 * Premium product catalog (AMAN HERBALS-style structure).
 *
 * The filterable grid is a client component that reads `?category=` and
 * `?sort=` from the URL — so deep links from the category tiles and the mega
 * menu work, and filter state stays shareable and back-button friendly. The
 * hero + chrome (navbar/footer/WhatsApp) render on the server around it.
 * All products, pricing and per-product URLs come straight from
 * src/lib/products.ts — nothing invented.
 */
export default function ProductsPage() {
  return (
    <main>
      <Navbar />
      <ProductCatalog />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
