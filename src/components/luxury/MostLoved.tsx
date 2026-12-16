import Link from 'next/link'
import { FaArrowRight, FaStar } from 'react-icons/fa'
import { mostLovedProducts } from '@/lib/collections'
import { SectionHeading } from './primitives'
import ProductCarousel from './ProductCarousel'
import Reveal from './Reveal'

export default function MostLoved() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeading
            kicker="Customer Favourites"
            title="Most Loved"
            subtitle="The botanicals our customers reach for again and again — swipe through the range."
            align="left"
            className="!mb-0"
          />
          <Link
            href="/products"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-gold-700 hover:text-gold-800 transition-colors shrink-0"
          >
            View all products <FaArrowRight size={13} />
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <ProductCarousel products={mostLovedProducts()} />
        </Reveal>

        <div className="text-center mt-10 md:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-primary-700 text-primary-700 font-semibold rounded-full hover:bg-primary-700 hover:text-white transition-colors"
          >
            Explore All Products <FaArrowRight size={14} />
          </Link>
        </div>

        <Reveal delay={0.12} className="flex justify-center mt-12">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-gray-400">
            <FaStar size={12} className="text-gold-500" />
            Loved by homes, formulators &amp; exporters
          </span>
        </Reveal>
      </div>
    </section>
  )
}
