import { COMPANY_INFO } from '@/lib/company'
import { products } from '@/lib/products'
import Link from 'next/link'
import { FaLeaf, FaWhatsapp, FaArrowRight } from 'react-icons/fa'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-nature-50 via-white to-primary-50">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 text-8xl">🌿</div>
          <div className="absolute top-40 right-20 text-6xl">🍃</div>
          <div className="absolute bottom-40 left-1/4 text-7xl">🌱</div>
          <div className="absolute bottom-20 right-1/3 text-5xl">☘️</div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-6">
              <FaLeaf size={14} />
              <span className="text-sm font-medium">Trusted Herbal Products Supplier</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              {COMPANY_INFO.tagline}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
              {COMPANY_INFO.name} — Your trusted partner for premium herbal powders, Ayurvedic ingredients, and natural wellness products. Serving B2B, wholesale, and export markets worldwide.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link href="/products" className="btn-primary">
                Explore Products
                <FaArrowRight className="ml-2" size={16} />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Us
              </Link>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20${COMPANY_INFO.name},%20I%20would%20like%20a%20quote.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <FaWhatsapp className="mr-2" size={18} />
                Get a Quote
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-xs">✓</span>
                </div>
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-xs">✓</span>
                </div>
                <span>B2B & Export Ready</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-xs">✓</span>
                </div>
                <span>100% Natural</span>
              </div>
            </div>
          </div>

          {/* Right Content - Featured Products */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 animate-slide-up">
            {products.slice(0, 6).map((product, index) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="card p-4 text-center group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-20 h-20 mx-auto mb-3 rounded-full bg-${product.color}-100 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
                  {product.icon}
                </div>
                <h3 className="font-semibold text-sm text-gray-900 group-hover:text-primary-600 transition-colors">
                  {product.shortName}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{product.category}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-gray-400 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
