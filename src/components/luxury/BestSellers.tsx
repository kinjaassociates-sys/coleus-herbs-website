import Link from 'next/link'
import { FaArrowRight, FaTrophy } from 'react-icons/fa'
import { bestSellerProducts } from '@/lib/collections'
import { SectionHeading } from './primitives'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

export default function BestSellers() {
  const featured = bestSellerProducts()
  if (featured.length === 0) return null

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="Signature Range"
            title="Best Sellers"
            subtitle="Our highest-value finishes — the ready-to-use products that round out the botanical range."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="text-center mt-14 flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-gray-400">
            <FaTrophy size={12} className="text-gold-500" /> Loved across homes, salons &amp; formulations
          </span>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-primary-700 text-primary-700 font-semibold rounded-full hover:bg-primary-700 hover:text-white transition-colors"
          >
            Explore All Products <FaArrowRight size={14} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
