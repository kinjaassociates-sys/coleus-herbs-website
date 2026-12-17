// Note: marketplace listings are not live yet. No real listing URLs are
// published (see products.ts `marketplaceUrls`, currently empty), so this
// section is framed as "coming soon" — we do not invent listings.
import { FaAmazon, FaShoppingBag, FaClock } from 'react-icons/fa'
import { Kicker, GoldDivider } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

const marketplaces = [
  { name: 'Amazon', icon: FaAmazon, accent: 'text-amber-500' },
  { name: 'Flipkart', icon: FaShoppingBag, accent: 'text-blue-500' },
  { name: 'Meesho', icon: FaShoppingBag, accent: 'text-pink-500' },
]

export default function MarketplaceAvailability() {
  return (
    <section className="py-16 md:py-20 bg-ivory border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-4 mb-12">
          <Kicker>Shop Online</Kicker>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900 text-center">
            Soon on Your Favourite Marketplaces
          </h2>
          <GoldDivider />
          <p className="max-w-2xl text-center text-base md:text-lg text-gray-500 leading-relaxed">
            COLEUS HERBS products will soon be available on leading e-commerce
            platforms — meanwhile, reach us directly for orders.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {marketplaces.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.06}>
              <div className="card h-full p-6 text-center group bg-white border-gray-100 hover:border-gold-300">
                <div className="w-16 h-16 mx-auto mb-4 bg-ivory border border-gray-100 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <m.icon className={`${m.accent} text-3xl`} />
                </div>
                <h3 className="text-lg font-serif font-semibold text-gray-900 mb-3 group-hover:text-primary-800 transition-colors">
                  {m.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-700 bg-gold-500/10 px-4 py-2 rounded-full">
                  <FaClock size={11} /> Coming Soon
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
