import { MetadataRoute } from 'next'
import { products, getAllProductSlugs } from '@/lib/products'
import { COMPANY_INFO } from '@/lib/company'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'

  const staticPages = [
    { url: baseUrl, priority: 1, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/about`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/products`, priority: 0.9, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/quality`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/why-us`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/manufacturing`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/b2b-enquiry`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/export`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/contact`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/blog`, priority: 0.6, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/reviews`, priority: 0.5, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/privacy-policy`, priority: 0.3, changeFrequency: 'yearly' as const },
    { url: `${baseUrl}/terms`, priority: 0.3, changeFrequency: 'yearly' as const },
    { url: `${baseUrl}/shipping`, priority: 0.3, changeFrequency: 'yearly' as const },
    { url: `${baseUrl}/returns`, priority: 0.3, changeFrequency: 'yearly' as const },
  ]

  const productPages = getAllProductSlugs().map((slug) => {
    const product = products.find((p) => p.slug === slug)
    return {
      url: `${baseUrl}/products/${slug}`,
      lastModified: new Date(),
      priority: 0.8,
      changeFrequency: 'weekly' as const,
    }
  })

  return [...staticPages, ...productPages]
}
