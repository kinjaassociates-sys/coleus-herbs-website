'use client'

import Image from 'next/image'

const marketplaces = [
  {
    name: 'Amazon',
    href: '#',
    logo: '/images/marketplaces/amazon.svg',
    color: 'bg-orange-500 hover:bg-orange-600',
  },
  {
    name: 'Flipkart',
    href: '#',
    logo: '/images/marketplaces/flipkart.svg',
    color: 'bg-blue-500 hover:bg-blue-600',
  },
  {
    name: 'Meesho',
    href: '#',
    logo: '/images/marketplaces/meesho.svg',
    color: 'bg-pink-500 hover:bg-pink-600',
  },
]

export default function MarketplaceAvailability() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 via-white to-nature-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            Shop Now
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Available on Your Favourite Marketplaces
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Shop our premium herbal products on India's most trusted e-commerce platforms. Fast delivery, secure payments, and genuine products guaranteed.
          </p>
        </div>

        {/* Marketplace Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {marketplaces.map((marketplace) => (
            <a
              key={marketplace.name}
              href={marketplace.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-6 text-center group hover:shadow-xl transition-all duration-300"
            >
              {/* Logo Placeholder */}
              <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-gray-700">{marketplace.name}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {marketplace.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Shop on {marketplace.name}
              </p>

              <span className={`inline-block px-6 py-2.5 text-white rounded-lg font-medium ${marketplace.color} transition-colors`}>
                Visit {marketplace.name}
              </span>
            </a>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            ✓ Official COLEUS HERBS store on all platforms • Secure payments • Fast delivery
          </p>
        </div>
      </div>
    </section>
  )
}
