'use client'

import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa'

export default function NotFound() {
  return (
    <main>
      <Navbar />
      <section className="relative overflow-hidden bg-white py-24 md:py-32">
        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6 select-none">🌿</div>
          <h1 className="text-7xl md:text-8xl font-sans font-semibold tracking-tight text-gray-900 mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-sans font-semibold tracking-tight text-gray-900 mb-4">
            Page not found
          </h2>
          <p className="text-gray-500 leading-relaxed mb-9">
            The page you are looking for might have been removed, had its name
            changed, or is temporarily unavailable.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
            >
              Go back home <FaArrowRight size={13} />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-gray-300 text-gray-900 font-semibold rounded-full hover:border-gold-500 hover:text-gold-600 transition-colors"
            >
              Browse products
            </Link>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
