import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import LuxuryHeader from '@/components/luxury/LuxuryHeader'
import LuxuryFooter from '@/components/luxury/LuxuryFooter'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { getProductBySlug, products, getBotanicalName, getDiscountPct } from '@/lib/products'
import type { Product } from '@/lib/products'
import { COMPANY_INFO } from '@/lib/company'
import Link from 'next/link'
import { FaWhatsapp, FaCheck, FaClipboardList, FaBoxOpen, FaLeaf, FaArrowRight, FaGlobeAmericas } from 'react-icons/fa'
import { FaChevronRight } from 'react-icons/fa'
import ProductImageGallery from '@/components/ProductImageGallery'
import MarketplaceButtons from '@/components/ui/MarketplaceButtons'
import ProductReviews from '@/components/reviews/ProductReviews'
import ProductCard from '@/components/luxury/ProductCard'
import { SectionHeading } from '@/components/luxury/primitives'

// schema.org Product.image accepts a string or an array — use the full gallery
// (main first) when a product has one.
function productImages(product: Product, baseUrl: string): string | string[] {
  const list =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image]
  return list.length > 1
    ? list.map((p) => `${baseUrl}${p}`)
    : `${baseUrl}${list[0]}`
}

interface ProductPageProps {
  params: { slug: string }
}

// Offer schema — emitted only when the product has an approved retail price.
// No incomplete Offer schema is ever generated for B2B / enquiry-only products.
function buildOffer(product: Product, baseUrl: string) {
  if (!product.pricing) return null
  const discount = getDiscountPct(product.pricing)
  return {
    '@type': 'AggregateOffer',
    lowPrice: product.pricing.price,
    highPrice: product.pricing.mrp,
    priceCurrency: 'INR',
    offerCount: 1,
    url: `${baseUrl}/products/${product.slug}`,
    availability: 'https://schema.org/InStock',
    ...(discount !== undefined ? { percentOff: discount } : {}),
  }
}

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProductBySlug(params.slug)

  if (!product) {
    return { title: 'Product Not Found' }
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'
  const productUrl = `${baseUrl}/products/${params.slug}`

  const botanicalName = getBotanicalName(product.slug)

  const productJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    url: productUrl,
    image: productImages(product, baseUrl),
    brand: {
      '@type': 'Brand',
      name: COMPANY_INFO.name,
    },
    manufacturer: {
      '@type': 'Organization',
      name: COMPANY_INFO.name,
      url: baseUrl,
    },
    category: product.category,
  }
  if (botanicalName) {
    productJsonLd.additionalProperty = [
      {
        '@type': 'PropertyValue',
        name: 'Botanical Name',
        value: botanicalName,
      },
    ]
  }
  const offer = buildOffer(product, baseUrl)
  if (offer) productJsonLd.offer = offer

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: `${baseUrl}/products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  }

  return {
    title: `${product.name}`,
    description: `${product.description} Available in multiple packaging sizes. Contact us for bulk orders and wholesale enquiries.`,
    keywords: [product.name, product.category, product.shortName + ' powder supplier', product.shortName + ' wholesale', 'bulk ' + product.shortName],
    alternates: {
      canonical: productUrl,
    },
    other: {
      'product-jsonld': JSON.stringify(productJsonLd),
      'breadcrumb-jsonld': JSON.stringify(breadcrumbJsonLd),
    },
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3)

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'
  const productUrl = `${baseUrl}/products/${params.slug}`

  const botanicalName = getBotanicalName(product.slug)

  const productJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    url: productUrl,
    image: productImages(product, baseUrl),
    brand: { '@type': 'Brand', name: COMPANY_INFO.name },
    manufacturer: { '@type': 'Organization', name: COMPANY_INFO.name, url: baseUrl },
    category: product.category,
  }
  if (botanicalName) {
    productJsonLd.additionalProperty = [
      { '@type': 'PropertyValue', name: 'Botanical Name', value: botanicalName },
    ]
  }
  const offer = buildOffer(product, baseUrl)
  if (offer) productJsonLd.offer = offer

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${baseUrl}/products` },
      { '@type': 'ListItem', position: 3, name: product.name, item: productUrl },
    ],
  }

  return (
    <main>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <LuxuryHeader />

      {/* Breadcrumb */}
      <div className="bg-ivory border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-primary-700 transition-colors">Home</Link>
            <FaChevronRight size={12} />
            <Link href="/products" className="hover:text-primary-700 transition-colors">Products</Link>
            <FaChevronRight size={12} />
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div>
              <ProductImageGallery product={product} />
            </div>

            {/* Product Info */}
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-gold-700 bg-gold-500/10 px-3.5 py-1.5 rounded-full mb-4">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900 leading-tight mb-4">
                {product.name}
              </h1>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">{product.description}</p>

              {botanicalName && (
                <div className="mb-6 flex items-center gap-2">
                  <FaLeaf className="text-primary-700" size={14} />
                  <span className="text-sm text-gray-600">
                    Botanical name: <em className="text-gray-900 font-medium">{botanicalName}</em>
                  </span>
                </div>
              )}

              {/* Pricing */}
              {product.pricing ? (
                <div className="mb-8 p-5 md:p-6 rounded-3xl bg-ivory border border-gold-300/40">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <span className="text-3xl font-bold text-gray-900">
                      ₹{product.pricing.price}
                    </span>
                    <span className="text-lg text-gray-400 line-through">₹{product.pricing.mrp}</span>
                    {getDiscountPct(product.pricing) !== undefined && (
                      <span className="text-sm font-semibold text-primary-800 bg-primary-900/5 border border-primary-900/10 px-2.5 py-1 rounded-full">
                        {getDiscountPct(product.pricing)}% off
                      </span>
                    )}
                    <span className="text-sm text-gray-500">for {product.pricing.size}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Retail price · Larger pack sizes available · Bulk &amp; wholesale prices on enquiry
                  </p>

                  {product.bulkPrices && product.bulkPrices.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gold-300/40">
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-700 mb-3">
                        Bulk / Wholesale (per pack)
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {product.bulkPrices.map((b) => (
                          <div
                            key={b.size}
                            className="flex items-baseline justify-between rounded-xl bg-white border border-gray-100 px-3.5 py-2.5"
                          >
                            <span className="text-sm font-medium text-gray-900">{b.size}</span>
                            <span className="text-sm font-bold text-gray-900">
                              ₹{b.pricePerKg.toLocaleString('en-IN')}
                              <span className="text-xs font-normal text-gray-500">/kg</span>
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500 mt-2.5">
                        Prices shown per kg for each pack size · Export/contract pricing on confirmation
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mb-8 p-5 rounded-3xl bg-ivory border border-gold-300/40">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">B2B / Wholesale product.</span>{' '}
                    Custom formulations and contract packaging available — contact us for a quote.
                  </p>
                </div>
              )}

              {/* Benefits */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FaCheck className="text-primary-600" size={20} />
                  Key Benefits
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {product.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-2">
                      <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <FaCheck size={10} className="text-primary-600" />
                      </div>
                      <span className="text-gray-600 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FaClipboardList className="text-primary-600" size={20} />
                  Applications
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span key={app} className="text-sm text-gray-700 bg-gray-100 px-3 py-1.5 rounded-full">
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Packaging Sizes */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FaBoxOpen className="text-primary-600" size={20} />
                  Available Packaging Sizes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.packagingSizes.map((size) => (
                    <span key={size} className="text-sm font-medium text-primary-700 bg-primary-50 border border-primary-200 px-3 py-1.5 rounded-full">
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              {/* Marketplace Buy Buttons */}
              <div className="mb-6">
                <MarketplaceButtons
                  amazonUrl={product.marketplaceUrls?.amazon}
                  flipkartUrl={product.marketplaceUrls?.flipkart}
                  meeshoUrl={product.marketplaceUrls?.meesho}
                  productName={product.name}
                />
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/b2b-enquiry"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-900 text-ivory font-semibold rounded-full hover:bg-primary-800 transition-colors shadow-sm"
                >
                  Enquire now <FaArrowRight size={13} />
                </Link>
                <Link
                  href="/b2b-enquiry"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500/15 text-gold-700 font-semibold rounded-full hover:bg-gold-500/25 transition-colors"
                >
                  <FaWhatsapp size={16} /> WhatsApp Enquiry
                </Link>
              </div>

              {/* Trust row */}
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                {[
                  { icon: FaLeaf, label: '100% natural' },
                  { icon: FaGlobeAmericas, label: 'Export ready' },
                ].map((t) => (
                  <span key={t.label} className="inline-flex items-center gap-2 text-xs text-gray-500">
                    <t.icon className="text-gold-600" size={13} /> {t.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Reviews */}
      <ProductReviews product={product} />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 md:py-20 bg-ivory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              kicker="Keep Exploring"
              title="Related Products"
              className="!mb-12"
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rp) => (
                <ProductCard key={rp.slug} product={rp} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      <LuxuryFooter />
      <WhatsAppFloat />
    </main>
  )
}
