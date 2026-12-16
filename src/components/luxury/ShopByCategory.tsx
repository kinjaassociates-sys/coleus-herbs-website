import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa'
import { products } from '@/lib/products'
import { Kicker, GoldDivider } from './primitives'

const CATEGORY_ICONS: Record<string, string> = {
  'Herbal Powders': '🌿',
  'Ayurvedic Herbs': '⚡',
  'Superfood Powders': '🌱',
  'Herbal Hair Care': '💆',
  'Natural Clays': '🏺',
  'Skincare Products': '✨',
  'Hair Care': '🧴',
  'Body Care': '🧴',
  'Herbal Extracts': '🧪',
}

export default function ShopByCategory() {
  const categories = Array.from(new Set(products.map((p) => p.category)))

  return (
    <section className="py-20 md:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 mb-14">
          <Kicker>Explore the Collection</Kicker>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900 text-center">
            Shop by Category
          </h2>
          <GoldDivider />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat).length
            return (
              <Link
                key={cat}
                href="/products"
                className="group relative bg-white rounded-2xl border border-gray-100 p-6 text-center transition-all duration-300 hover:border-gold-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="text-3xl mb-3">{CATEGORY_ICONS[cat] || '🌿'}</div>
                <h3 className="text-sm font-serif font-semibold text-gray-900 mb-1 group-hover:text-gold-700 transition-colors">
                  {cat}
                </h3>
                <p className="text-xs text-gray-400">
                  {count} {count === 1 ? 'item' : 'items'}
                </p>
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gold-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-b-2xl" />
              </Link>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-600 hover:text-gold-700 transition-colors"
          >
            View all products <FaArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  )
}
