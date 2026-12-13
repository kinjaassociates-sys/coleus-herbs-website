'use client'

import { FaAmazon, FaShoppingBag } from 'react-icons/fa'

interface MarketplaceButtonsProps {
  amazonUrl?: string
  flipkartUrl?: string
  meeshoUrl?: string
  productName: string
}

export default function MarketplaceButtons({
  amazonUrl,
  flipkartUrl,
  meeshoUrl,
  productName,
}: MarketplaceButtonsProps) {
  const hasAnyMarketplace = amazonUrl || flipkartUrl || meeshoUrl

  if (!hasAnyMarketplace) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          <strong>Coming Soon:</strong> Marketplace listings for {productName} are being added. Please contact us for purchase information.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Buy Online</h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {amazonUrl && (
          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-lg font-medium transition-colors"
          >
            <FaAmazon size={20} />
            <span>Buy on Amazon</span>
          </a>
        )}

        {flipkartUrl && (
          <a
            href={flipkartUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg font-medium transition-colors"
          >
            <FaShoppingBag size={20} />
            <span>Buy on Flipkart</span>
          </a>
        )}

        {meeshoUrl && (
          <a
            href={meeshoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-3 rounded-lg font-medium transition-colors"
          >
            <FaShoppingBag size={20} />
            <span>Buy on Meesho</span>
          </a>
        )}
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Opens in a new tab • Secure payment • Fast delivery
      </p>
    </div>
  )
}
