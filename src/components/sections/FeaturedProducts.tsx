import Link from 'next/link'
import { products, getDiscountPct } from '@/lib/products'
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa'

const categoryIcons: Record<string, string> = {
  'Herbal Powders': '🌿',
  'Ayurvedic Herbs': '⚡',
  'Superfood Powders': '🌱',
  'Herbal Hair Care': '💆',
  'Natural Clays': '🏺',
  'Herbal Extracts': '🧪',
}

export default function FeaturedProducts() {
  const categories = Array.from(new Set(products.map(p => p.category)))

  return (
    <section id="featured" className="py-16 md:py-20 lg:py-24 bg-gray-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-heading">Our Premium Products</h2>
          <p className="section-subheading">
            Discover our complete range of premium herbal powders, Ayurvedic ingredients, and natural wellness products.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <span
              key={category}
              className="inline-flex items-center gap-2 px-5 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-primary-400 hover:text-primary-600 transition-colors"
            >
              <span>{categoryIcons[category] || '🌿'}</span>
              {category}
            </span>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.slug}
              className="card group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="p-6">
                <div className="w-full h-40 rounded-xl mb-4 overflow-hidden bg-white">
                  <img
                    src={product.image || '/images/products-group.webp'}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="mb-2">
                  <span className="inline-block text-xs font-medium text-primary-600 bg-primary-50 px-2.5 py-0.5 rounded-full">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {product.benefits.slice(0, 3).map((benefit) => (
                    <span
                      key={benefit}
                      className="text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
                {/* Price */}
                {product.pricing ? (
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-lg font-bold text-gray-900">₹{product.pricing.price}</span>
                    <span className="text-sm text-gray-400 line-through">₹{product.pricing.mrp}</span>
                    {getDiscountPct(product.pricing) !== undefined && (
                      <span className="text-xs font-semibold text-primary-700 bg-primary-100 px-2 py-0.5 rounded-full">
                        {getDiscountPct(product.pricing)}% off
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="mb-4">
                    <span className="text-xs font-medium text-secondary-700 bg-secondary-100 px-2.5 py-1 rounded-full">
                      B2B / Enquiry
                    </span>
                  </div>
                )}

                <div className="flex gap-2">
                  <Link
                    href={`/products/${product.slug}`}
                    className="flex-1 text-center btn-primary text-sm py-2.5"
                  >
                    View Details
                  </Link>
                  <Link
                    href="/b2b-enquiry"
                    className="btn-whatsapp text-sm py-2.5 px-3"
                    aria-label={`Enquire about ${product.name}`}
                  >
                    <FaWhatsapp size={18} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/products" className="btn-primary">
            View All Products
            <FaArrowRight className="ml-2" size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
