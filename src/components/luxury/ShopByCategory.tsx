import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa'
import { CATEGORY_GROUPS, productsInGroup } from '@/lib/collections'
import { Kicker, GoldDivider } from './primitives'
import Reveal from './Reveal'

/**
 * "Shop by Category" — the AMAN HERBALS browsing mechanic, mapped to the
 * brand's 9 storefront categories. Each tile is a real, working destination:
 * a ?category= filter on /products, or the B2B channel link for Bulk &
 * Wholesale. Nothing here is invented.
 */
export default function ShopByCategory() {
  return (
    <section className="py-20 md:py-28 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-center gap-4 mb-14">
            <Kicker>Explore the Collection</Kicker>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif font-semibold text-gray-900 text-center">
              Shop by Category
            </h2>
            <GoldDivider />
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 md:gap-5">
          {CATEGORY_GROUPS.map((cat, i) => {
            const count = productsInGroup(cat).length
            const href = cat.link ?? `/products?category=${cat.slug}`
            return (
              <Reveal key={cat.slug} delay={i * 0.03}>
                <Link
                  href={href}
                  className="group relative bg-white rounded-2xl border border-gray-100 p-5 md:p-6 text-center overflow-hidden transition-all duration-300 hover:border-gold-300 hover:shadow-[0_18px_40px_-20px_rgba(7,51,24,0.3)] hover:-translate-y-1 h-full"
                >
                  <div className="text-2xl md:text-3xl mb-3 select-none">{cat.icon}</div>
                  <h3 className="text-sm md:text-base font-serif font-semibold text-gray-900 mb-1 group-hover:text-primary-800 transition-colors leading-tight">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] md:text-xs text-gray-400">
                    {cat.link ? 'Bulk & export supply' : count > 0 ? `${count} products` : 'On enquiry'}
                  </p>
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gold-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </Link>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1} className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-700 hover:text-gold-800 transition-colors"
          >
            View all products <FaArrowRight size={13} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
