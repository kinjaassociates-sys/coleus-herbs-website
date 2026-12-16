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
      <section className="relative overflow-hidden bg-primary-950 py-24 md:py-32">
        <div className="absolute inset-0 pointer-events-none opacity-[0.1] select-none">
          <div className="absolute -top-10 left-10 text-8xl">🌿</div>
          <div className="absolute bottom-6 right-10 text-7xl">🍃</div>
        </div>
        <div className="absolute -top-40 -right-40 w-[30rem] h-[30rem] bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6 select-none">🌿</div>
          <h1 className="text-7xl md:text-8xl font-serif font-semibold text-ivory mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-ivory mb-4">
            Page not found
          </h2>
          <p className="text-ivory/70 leading-relaxed mb-9">
            The page you are looking for might have been removed, had its name
            changed, or is temporarily unavailable.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 text-primary-950 font-semibold rounded-full hover:bg-gold-400 transition-colors"
            >
              Go back home <FaArrowRight size={13} />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-ivory/30 text-ivory font-semibold rounded-full hover:border-gold-400 hover:text-gold-300 transition-colors"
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
