import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import CTASection from '@/components/sections/CTASection'
import SojatHeritage from '@/components/sections/SojatHeritage'
import { COMPANY_INFO } from '@/lib/company'
import { FaLeaf, FaHeart, FaBullseye, FaUsers, FaHandshake } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${COMPANY_INFO.name} — your trusted partner in premium herbal products, Ayurvedic ingredients, and natural wellness solutions.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/about`,
  },
}

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              About {COMPANY_INFO.name}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Your trusted partner in premium herbal products and natural wellness solutions. We bridge the gap between nature and industry with quality, integrity, and commitment.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                <FaLeaf className="text-primary-600 text-3xl" />
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                Who We Are
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  {COMPANY_INFO.name} is a dedicated herbal products company focused on sourcing, processing, and supplying premium-quality herbal ingredients to businesses worldwide.
                </p>
                <p>
                  We specialize in a wide range of herbal powders, Ayurvedic ingredients, and natural plant-based products that serve the wellness, cosmetic, pharmaceutical, and food industries.
                </p>
                <p>
                  With a commitment to quality and customer satisfaction, we have built a reputation as a reliable supplier for B2B, wholesale, and export markets. Our products are sourced from trusted growers and processed under strict quality control measures.
                </p>
                <p>
                  We believe in creating lasting business relationships based on transparency, quality, and mutual growth. Every product we supply reflects our dedication to excellence and our respect for the natural ingredients we work with.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-nature-50 rounded-2xl p-8 lg:p-12">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Product Range', value: '10+ Products' },
                  { label: 'Years of Experience', value: 'Established' },
                  { label: 'Market Coverage', value: 'Pan-India & Export' },
                  { label: 'Business Type', value: 'B2B & Wholesale' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl p-5 text-center shadow-sm">
                    <p className="text-2xl font-bold text-primary-600 mb-1">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                <FaBullseye className="text-primary-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become a globally recognized leader in the herbal products industry, setting benchmarks for quality, sustainability, and customer satisfaction while making the benefits of natural wellness accessible to businesses worldwide.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                <FaHeart className="text-primary-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver premium-quality herbal products and Ayurvedic ingredients that meet the highest standards of purity and efficacy. We are committed to building long-term partnerships through trust, quality, and exceptional service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">Our Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: FaLeaf,
                title: 'Quality First',
                description: 'Every product undergoes rigorous quality checks to ensure purity, potency, and consistency.',
              },
              {
                icon: FaUsers,
                title: 'Customer Focus',
                description: 'We prioritize understanding and meeting the unique needs of each client, building lasting partnerships.',
              },
              {
                icon: FaHandshake,
                title: 'Integrity',
                description: 'Transparent business practices, honest communication, and delivering on our commitments.',
              },
            ].map((value) => (
              <div key={value.title} className="card p-8 text-center">
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <value.icon className="text-primary-600 text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SojatHeritage />

      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
