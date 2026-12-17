import { FaLeaf, FaAward, FaTruck, FaUsers, FaHandshake, FaGlobeAmericas } from 'react-icons/fa'
import { SectionHeading } from '@/components/luxury/primitives'
import Reveal from '@/components/luxury/Reveal'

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

/**
 * Aman-matched: clean white section, gray hairlines, teal accent circles,
 * no botanical texture.
 */
export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-24 bg-white relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="The COLEUS Standard"
            title="Why Choose COLEUS HERBS"
            subtitle="We are committed to delivering the finest herbal products with unmatched quality, reliability, and service."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.05}>
              <div className="group card h-full p-8 text-center bg-white border-gray-100 hover:border-gold-300 hover:shadow-md transition-all duration-300">
                <div className="w-16 h-16 mx-auto mb-5 bg-gold-50 border border-gold-200 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-gold-500 group-hover:border-gold-500">
                  <feature.icon
                    size={26}
                    className="text-gold-500 group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <h3 className="text-xl font-sans font-semibold text-gray-900 mb-3 group-hover:text-gold-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-[15px]">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
