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

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* ambient texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] select-none">
        <div className="absolute top-10 right-10 text-8xl">🌿</div>
      </div>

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
              <div className="group card h-full p-8 text-center bg-ivory/60 border-gray-100 hover:border-gold-300">
                <div className="w-16 h-16 mx-auto mb-5 bg-primary-900/5 border border-gold-400/30 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-primary-900">
                  <feature.icon
                    size={26}
                    className="text-primary-800 group-hover:text-gold-300 transition-colors duration-300"
                  />
                </div>
                <h3 className="text-xl font-serif font-semibold text-gray-900 mb-3 group-hover:text-primary-800 transition-colors">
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
