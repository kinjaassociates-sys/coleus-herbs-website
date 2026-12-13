'use client'

import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import Link from 'next/link'
import { FaLeaf } from 'react-icons/fa'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-nature-50 via-white to-primary-50">
      <Navbar />
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="text-center max-w-lg mx-auto px-4">
          <div className="text-8xl mb-6">🌿</div>
          <h1 className="text-6xl font-bold text-primary-600 mb-4">404</h1>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary">
              Go Back Home
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
