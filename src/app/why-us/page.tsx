import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import CTASection from '@/components/sections/CTASection'
import { COMPANY_INFO } from '@/lib/company'
import { FaLeaf, FaAward, FaTruck, FaUsers, FaHandshake, FaGlobeAmericas, FaClock, FaShieldAlt } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Why Choose Us',
  description: `Discover why ${COMPANY_INFO.name} is the preferred herbal products supplier. Quality, reliability, and long-term partnerships.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/why-us`,
  },
}

const reasons = [
  {
    icon: FaLeaf,
    title: 'Premium Quality Products',
    description: 'Every product is sourced from the finest raw materials and processed under strict quality control to ensure purity and consistency.',
  },
  {
    icon: FaAward,
    title: 'Consistent Quality Standards',
    description: 'We maintain consistent batch quality through standardized sourcing and processing protocols, ensuring reliability for every order.',
  },
  {
    icon: FaTruck,
    title: 'Reliable & Timely Delivery',
    description: 'Our efficient logistics network ensures on-time delivery for both domestic and international shipments, minimizing your wait time.',
  },
  {
    icon: FaShieldAlt,
    title: 'Transparent Pricing',
    description: 'We offer competitive, transparent pricing with no hidden costs. Volume discounts available for bulk and regular orders.',
  },
  {
    icon: FaHandshake,
    title: 'Long-Term Partnerships',
    description: 'We believe in building lasting relationships with our clients, offering personalized service and growing together.',
  },
  {
    icon: FaUsers,
    title: 'Dedicated Support',
    description: 'Our team provides dedicated support for all your requirements — from product selection to delivery and after-sales service.',
  },
  {
    icon: FaGlobeAmericas,
    title: 'Export Expertise',
    description: 'With experience in international trade, we provide complete support for export orders including documentation and logistics.',
  },
  {
    icon: FaClock,
    title: 'Quick Response Time',
    description: 'We understand the importance of time in business. Our team responds promptly to all enquiries and order requests.',
  },
]

export default function WhyUsPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Why Choose {COMPANY_INFO.name}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are committed to excellence in every aspect — from sourcing to delivery. Here is why businesses trust us.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {reasons.map((reason, index) => (
                <div
                  key={reason.title}
                  className="card p-8 text-center group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-5 group-hover:bg-primary-600 transition-colors duration-300">
                    <reason.icon
                      size={28}
                      className="text-primary-600 group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                  <p className="text-gray-600">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
