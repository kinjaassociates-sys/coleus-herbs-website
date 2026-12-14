'use client'

import Link from 'next/link'
import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <Link
        href="/b2b-enquiry"
        className="flex items-center gap-2 bg-green-600 text-white px-5 py-3.5 rounded-full shadow-xl hover:shadow-2xl hover:bg-green-700 transition-all duration-300 hover:scale-105 group"
      >
        <FaWhatsapp size={24} />
        <span className="hidden sm:inline font-medium">Enquire with us</span>
      </Link>
    </div>
  )
}
