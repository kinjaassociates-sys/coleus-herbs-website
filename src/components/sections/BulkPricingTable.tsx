import Link from 'next/link'
import { products } from '@/lib/products'
import { FaFileInvoiceDollar, FaWhatsapp } from 'react-icons/fa'

/**
 * Shared bulk-tier pricing table (14 powders with approved bulkPrices).
 * Single source of truth = src/lib/products.ts, so this stays in sync
 * with the product-detail pages. Rendered on /b2b-enquiry and /export.
 */
export default function BulkPricingTable() {
  const bulkProducts = products.filter((p) => p.bulkPrices && p.bulkPrices.length > 0)
  const sizes = ['1kg', '5kg', '25kg', '50kg']
  const priceFor = (slug: string, size: string) =>
    products.find((p) => p.slug === slug)?.bulkPrices?.find((b) => b.size === size)?.pricePerKg

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            Bulk &amp; Wholesale
          </span>
          <h2 className="section-heading">Bulk Pricing Tiers</h2>
          <p className="section-subheading">
            Approved per-kg rates for our 14 herbal powders. Larger quantities, contract
            packaging, and export pricing available on confirmation.
          </p>
        </div>

        {/* Price Table */}
        <div className="overflow-x-auto rounded-2xl shadow-lg bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-primary-700 text-white">
                <th className="text-left px-5 py-4 font-semibold sticky left-0 bg-primary-700">Product</th>
                {sizes.map((s) => (
                  <th key={s} className="px-4 py-4 text-right font-semibold">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bulkProducts.map((p, i) => (
                <tr
                  key={p.slug}
                  className={i % 2 === 0 ? 'border-b border-gray-100' : 'bg-gray-50/60 border-b border-gray-100'}
                >
                  <td className="px-5 py-3 font-medium text-gray-900 whitespace-nowrap sticky left-0 bg-inherit">
                    <Link href={`/products/${p.slug}`} className="hover:text-primary-600">
                      {p.shortName}
                    </Link>
                  </td>
                  {sizes.map((s) => {
                    const price = priceFor(p.slug, s)
                    return (
                      <td key={s} className="px-4 py-3 text-right">
                        {price ? (
                          <span className="font-semibold text-gray-900">
                            ₹{price.toLocaleString('en-IN')}
                            <span className="text-xs font-normal text-gray-500">/kg</span>
                          </span>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-gray-500 text-center mt-4 max-w-3xl mx-auto">
          Rates shown per kg for each pack size. 250g &amp; 500g retail packs, finished products
          (face wash, hair color, body lotion), and Herbal Extracts are priced on enquiry.
          All prices are indicative INR; final export/contract pricing confirmed at order.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link href="/b2b-enquiry" className="btn-primary">
            <FaFileInvoiceDollar className="mr-2" size={16} />
            Request a Bulk Quote
          </Link>
          <Link href="/b2b-enquiry" className="btn-whatsapp">
            <FaWhatsapp className="mr-2" size={16} />
            WhatsApp Enquiry
          </Link>
        </div>
      </div>
    </section>
  )
}
