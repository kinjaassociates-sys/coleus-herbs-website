import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { COMPANY_INFO } from '@/lib/company'
import Link from 'next/link'
import { FaArrowRight, FaCalendar, FaUser } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Herbal Knowledge Blog',
  description: `Learn about herbal products, Ayurvedic ingredients, natural wellness, and industry insights from ${COMPANY_INFO.name}.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/blog`,
  },
}

const blogPosts = [
  {
    slug: 'benefits-of-neem-powder',
    title: 'The Incredible Benefits of Neem Powder in Skincare and Wellness',
    excerpt: 'Discover the amazing properties of Neem powder and how it has been used for centuries in Ayurvedic medicine and natural skincare routines.',
    date: '2025-01-15',
    author: 'COLEUS HERBS Team',
    category: 'Herbal Knowledge',
    readTime: '5 min read',
  },
  {
    slug: 'ashwagandha-guide',
    title: 'Ashwagandha: A Complete Guide to the King of Ayurvedic Herbs',
    excerpt: 'Learn about Ashwagandha, its traditional uses, modern applications, and why it is one of the most popular Ayurvedic herbs today.',
    date: '2025-01-10',
    author: 'COLEUS HERBS Team',
    category: 'Ayurvedic Herbs',
    readTime: '6 min read',
  },
  {
    slug: 'organic-herbs-b2b',
    title: 'Guide to Sourcing Premium Herbal Products for B2B Business',
    excerpt: 'A comprehensive guide for businesses looking to source premium herbal products. Learn about quality checks, supplier selection, and market trends.',
    date: '2025-01-05',
    author: 'COLEUS HERBS Team',
    category: 'B2B Insights',
    readTime: '7 min read',
  },
  {
    slug: 'amla-superfood',
    title: 'Amla: The Superfood of Ayurveda and Its Modern Applications',
    excerpt: 'Explore the nutritional profile, health benefits, and versatile applications of Amla powder in today\'s health and wellness industry.',
    date: '2024-12-28',
    author: 'COLEUS HERBS Team',
    category: 'Herbal Knowledge',
    readTime: '5 min read',
  },
]

export default function BlogPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <section className="py-16 bg-gradient-to-br from-nature-50 via-white to-primary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Herbal Knowledge & Insights
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore articles, guides, and insights about herbal products, Ayurvedic ingredients, and the natural wellness industry.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <article key={post.slug} className="card group">
                  <div className="p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2.5 py-0.5 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-xs text-gray-500">{post.readTime}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                      <span className="flex items-center gap-1.5">
                        <FaCalendar size={14} />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaUser size={14} />
                        {post.author}
                      </span>
                    </div>
                    <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors flex items-center gap-2">
                      Read More
                      <FaArrowRight size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
