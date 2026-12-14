'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { products, getDiscountPct } from '@/lib/products'
import { FaArrowLeft, FaArrowRight, FaWhatsapp } from 'react-icons/fa'

export default function ProductSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const itemsPerView = {
    mobile: 1.5,
    tablet: 2.5,
    desktop: 4,
  }

  const maxIndex = Math.max(0, products.length - 4)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            Our Products
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Premium Product Range
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our complete range of herbal powders, Ayurvedic ingredients, skincare, and personal care products.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Left Arrow */}
          {currentIndex > 0 && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:text-primary-600 transition-colors -ml-4 hidden md:flex"
              aria-label="Scroll left"
            >
              <FaArrowLeft size={20} />
            </button>
          )}

          {/* Right Arrow */}
          {currentIndex < maxIndex && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:text-primary-600 transition-colors -mr-4 hidden md:flex"
              aria-label="Scroll right"
            >
              <FaArrowRight size={20} />
            </button>
          )}

          {/* Products Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth pb-4 -mx-4 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onScroll={(e) => {
              const container = e.currentTarget
              const maxScroll = container.scrollWidth - container.clientWidth
              const scrollPos = container.scrollLeft
              const newIndex = Math.round((scrollPos / maxScroll) * maxIndex)
              setCurrentIndex(Math.max(0, Math.min(newIndex, maxIndex)))
            }}
          >
            {products.map((product, index) => (
              <div
                key={product.slug}
                className="flex-shrink-0 w-[280px] sm:w-[300px] group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="card block h-full"
                >
                  {/* Product Image */}
                  <div className="relative w-full h-52 bg-gray-50 rounded-t-2xl overflow-hidden">
                    <Image
                      src={product.image || '/images/products-group.webp'}
                      alt={product.name}
                      width={300}
                      height={200}
                      className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="text-xs font-medium text-primary-700 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Benefits Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {product.benefits.slice(0, 3).map((benefit) => (
                        <span
                          key={benefit}
                          className="text-xs text-gray-600 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>

                    {/* Price */}
                    {product.pricing ? (
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-base font-bold text-gray-900">₹{product.pricing.price}</span>
                        <span className="text-sm text-gray-400 line-through">₹{product.pricing.mrp}</span>
                        {getDiscountPct(product.pricing) !== undefined && (
                          <span className="text-xs font-semibold text-primary-700 bg-primary-100 px-2 py-0.5 rounded-full">
                            {getDiscountPct(product.pricing)}% off
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="mb-3">
                        <span className="text-xs font-medium text-secondary-700 bg-secondary-100 px-2.5 py-1 rounded-full">
                          B2B / Enquiry
                        </span>
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <span className="text-xs text-gray-500">
                        {product.packagingSizes.length} sizes
                      </span>
                      <span className="text-sm font-semibold text-primary-600 group-hover:underline">
                        View Details →
                      </span>
                    </div>
                  </div>
                </Link>

                {/* WhatsApp Enquiry Button */}
                <Link
                  href="/b2b-enquiry"
                  className="mt-3 w-full bg-green-500 hover:bg-green-600 text-white text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  aria-label={`Enquire about ${product.name}`}
                >
                  <FaWhatsapp size={16} />
                  Enquire Now
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile scroll hint */}
        <p className="text-center text-sm text-gray-400 mt-4 md:hidden">
          ← Swipe to see more products →
        </p>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 btn-primary"
          >
            View All Products
            <FaArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
