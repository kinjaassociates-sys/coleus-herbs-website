import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getV16ProductBySlug, v16Products, slugMap } from '@/lib/v16-products'
import V16ProductClient from './V16ProductClient'

export function generateStaticParams() {
  return v16Products.map((p) => ({ slug: slugMap[p.id] }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = getV16ProductBySlug(params.slug)
  if (!product) return { title: 'Product Not Found' }
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'
  const productUrl = `${baseUrl}/products/${slugMap[product.id]}`
  return {
    title: `${product.name} | COLEUS HERBS`,
    description: `${product.title}. ${product.description}`,
    alternates: { canonical: productUrl },
  }
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getV16ProductBySlug(params.slug)
  if (!product) notFound()
  return <V16ProductClient product={product} slug={params.slug} />
}
