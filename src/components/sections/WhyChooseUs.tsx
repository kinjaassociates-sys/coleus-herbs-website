'use client'

import { FaLeaf, FaAward, FaTruck, FaUsers, FaHandshake, FaGlobeAmericas } from 'react-icons/fa'

const features = [
  {
    icon: FaLeaf,
    title: '100% Natural',
    description: 'Our products are sourced directly from nature, ensuring purity and authenticity in every batch.',
  },
  {
    icon: FaAward,
    title: 'Premium Quality',
    description: 'Rigorous quality testing at every stage ensures products meet the highest international standards.',
  },
  {
    icon: FaTruck,
    title: 'Reliable Supply Chain',
    description: 'Efficient logistics and strong supply chain management ensure on-time delivery, every time.',
  },
  {
    icon: FaUsers,
    title: 'Customer Focused',
    description: 'We build lasting relationships by understanding and meeting the unique needs of each client.',
  },
  {
    icon: FaHandshake,
    title: 'Trusted Partnership',
    description: 'We believe in transparent, long-term business partnerships with our valued clients worldwide.',
  },
  {
    icon: FaGlobeAmericas,
    title: 'Global Reach',
    description: 'Serving clients across multiple countries with efficient export and international delivery options.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-heading">Why Choose Us</h2>
          <p className="section-subheading">
            We are committed to delivering the finest herbal products with unmatched quality, reliability, and service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="card p-8 text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-5 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-colors duration-300">
                <feature.icon
                  size={28}
                  className="text-primary-600 group-hover:text-white transition-colors duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
