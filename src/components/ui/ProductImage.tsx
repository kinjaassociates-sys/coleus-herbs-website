'use client'

import { useState } from 'react'
import Image from 'next/image'
import { getProductBySlug } from '@/lib/products'

interface ProductImageProps {
  src: string
  alt: string
  slug: string
  width?: number
  height?: number
  className?: string
}

const gradientColors: Record<string, { from: string; to: string; icon: string }> = {
  'neem-powder': { from: 'from-green-100', to: 'to-green-50', icon: '🌿' },
  'ashwagandha-powder': { from: 'from-amber-100', to: 'to-amber-50', icon: '⚡' },
  'amla-powder': { from: 'from-yellow-100', to: 'to-green-50', icon: '🍃' },
  'moringa-powder': { from: 'from-teal-100', to: 'to-teal-50', icon: '🌱' },
  'tulsi-powder': { from: 'from-emerald-100', to: 'to-emerald-50', icon: '🪴' },
  'shikakai-powder': { from: 'from-orange-100', to: 'to-orange-50', icon: '💆' },
  'reetha-powder': { from: 'from-lime-100', to: 'to-lime-50', icon: '🧼' },
  'multani-mitti': { from: 'from-stone-100', to: 'to-stone-50', icon: '🏺' },
  'aloe-vera-powder': { from: 'from-green-100', to: 'to-emerald-50', icon: '💚' },
  'herbal-extracts': { from: 'from-purple-100', to: 'to-purple-50', icon: '🧪' },
}

export default function ProductImage({
  src,
  alt,
  slug,
  width = 600,
  height = 600,
  className = '',
}: ProductImageProps) {
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const colors = gradientColors[slug] || { from: 'from-gray-100', to: 'to-gray-50', icon: '🌿' }
  const product = getProductBySlug(slug)
  const displayText = product?.shortName || alt

  // If image failed or not loaded yet, show gradient fallback
  if (imgError || !src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${colors.from} ${colors.to} flex items-center justify-center relative overflow-hidden ${className}`}
      >
        <div className="text-center p-6">
          <div className="text-6xl md:text-7xl mb-3 filter drop-shadow-sm">{colors.icon}</div>
          <p className="text-sm md:text-base font-medium text-gray-700 max-w-[200px] leading-tight">
            {displayText}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gray-50 ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`object-cover w-full h-full transition-opacity duration-300 ${
          imgLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={() => setImgLoaded(true)}
        onError={() => setImgError(true)}
        unoptimized={src.startsWith('http')}
      />
      {/* Loading / Error fallback overlay */}
      {!imgLoaded && !imgError && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block w-8 h-8 border-3 border-primary-600 border-t-transparent rounded-full animate-spin mb-2" />
            <p className="text-xs text-gray-500">Loading...</p>
          </div>
        </div>
      )}
    </div>
  )
}
