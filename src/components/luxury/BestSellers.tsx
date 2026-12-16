import Link from 'next/link'
import Image from 'next/image'
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa'
import { products, getDiscountPct } from '@/lib/products'
import { SectionHeading } from './primitives'

// Signature picks shown on the homepage. All pricing comes straight from
// products.ts (approved retail prices) — nothing invented here.
const FEATURED_SLUGS = [
  'ashwagandha-powder',
  'charcoal-face-wash',
  'hair-color',
  'body-lotion',
]

export default function BestSellers() {
  const featured = FEATURED_SLUGS.map((slug) =>
    products.find((p) => p.slug === slug)
  ).filter(Boolean)

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Customer Favourites"
          title="Signature Collection"
          subtitle="Hand-picked products our customers return to — made with certified botanicals and rigorously quality-tested."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => {
            if (!product || !product.pricing) return null
            const discount = getDiscountPct(product.pricing)
            return (
              <div
                key={product.slug}
                className="group relative bg-ivory rounded-3xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                  />
                  {discount !== undefined && (
                    <span className="absolute top-4 left-4 text-[11px] font-semibold bg-gold-500 text-primary-950 px-2.5 py-1 rounded-full">
                      {discount}% off
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-1.5">
                    {product.category}
                  </p>
                  <h3 className="text-lg font-serif font-semibold text-gray-900 mb-3 group-hover:text-gold-700 transition-colors">
                    {product.name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-5">
                    <span className="text-xl font-bold text-gray-900">
                      ₹{product.pricing.price}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ₹{product.pricing.mrp}
                    </span>
                    <span className="text-xs text-gray-400">/ {product.pricing.size}</span>
                  </div>

                  {/* CTAs — link to real pages only (no fake cart/checkout yet) */}
                  <div className="flex gap-2">
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 bg-primary-900 text-ivory text-sm font-semibold rounded-full hover:bg-primary-800 transition-colors"
                    >
                      View <FaArrowRight size={12} />
                    </Link>
                    <Link
                      href="/b2b-enquiry"
                      className="inline-flex items-center justify-center px-3.5 bg-gold-500/15 text-gold-700 rounded-full hover:bg-gold-500/25 transition-colors"
                      aria-label={`Enquire about ${product.name}`}
                    >
                      <FaWhatsapp size={15} />
                    </Link>
                  </div>
                </div>

                {/* Gold hairline accent */}
                <div className="h-0.5 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            )
          })}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-primary-900 text-primary-900 font-semibold rounded-full hover:bg-primary-900 hover:text-ivory transition-colors"
          >
            Explore All Products <FaArrowRight className="ml-2" size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
