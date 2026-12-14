import Link from 'next/link'
import { products } from '@/lib/products'
import { FaArrowRight } from 'react-icons/fa'

// Build a unique, ordered list of categories from the product data so the
// tiles always match the real catalogue.
const categories = Array.from(new Set(products.map((p) => p.category)))

export default function ProductCategories() {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            What We Supply
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Product Categories
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From herbal powders to Ayurvedic herbs, natural clays and personal
            care — browse the range available for bulk, wholesale and export.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category) => {
            const count = products.filter((p) => p.category === category).length
            return (
              <Link
                key={category}
                href="/products"
                className="card p-6 flex items-center justify-between group"
              >
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {category}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {count} {count === 1 ? 'product' : 'products'} available
                  </p>
                </div>
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                  <FaArrowRight size={16} className="text-primary-600 group-hover:text-white transition-colors" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
