'use client'

import { COMPANY_INFO } from '@/lib/company'
import { FaWhatsapp, FaPhone, FaEnvelope } from 'react-icons/fa'

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20${COMPANY_INFO.name},%20I%20would%20like%20to%20enquire%20about%20your%20products.`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-green-600 text-white px-5 py-3.5 rounded-full shadow-xl hover:shadow-2xl hover:bg-green-700 transition-all duration-300 hover:scale-105 group"
      >
        <FaWhatsapp size={24} />
        <span className="hidden sm:inline font-medium">Chat with us</span>
      </a>
    </div>
  )
}
