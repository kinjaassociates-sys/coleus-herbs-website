import type { Metadata } from 'next'
import { COMPANY_INFO } from '@/lib/company'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'),
  title: {
    default: `${COMPANY_INFO.name} | Premium Herbal Products & Natural Wellness`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description: `${COMPANY_INFO.name} is a leading supplier of premium herbal products including Neem Powder, Ashwagandha Powder, Amla Powder, Moringa Powder, and other Ayurvedic ingredients. Trusted B2B supplier, wholesale partner, and exporter of natural herbal products.`,
  keywords: [
    'Herbal Products Company',
    'Neem Powder Supplier',
    'Ashwagandha Powder',
    'Natural Herbal Products',
    'Ayurvedic Herbal Ingredients',
    'Herbal Powder Wholesale',
    'Bulk Herbal Products Supplier',
    'Herbal Products Exporter',
    'Amla Powder',
    'Moringa Powder',
    'Tulsi Powder',
    'Shikakai Powder',
    'Reetha Powder',
    'Multani Mitti',
    'Aloe Vera Powder',
    'Herbal Extracts',
    'Natural Plant-Based Products',
    'Herbal Ingredients',
  ],
  authors: [{ name: COMPANY_INFO.name }],
  creator: COMPANY_INFO.name,
  publisher: COMPANY_INFO.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.colaxhub.com',
    siteName: COMPANY_INFO.name,
    title: `${COMPANY_INFO.name} | Premium Herbal Products`,
    description: 'Leading supplier of premium herbal products, Ayurvedic ingredients, and natural wellness solutions. B2B, wholesale, and export partner.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: COMPANY_INFO.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${COMPANY_INFO.name} | Premium Herbal Products`,
    description: 'Leading supplier of premium herbal products, Ayurvedic ingredients, and natural wellness solutions.',
    images: ['/images/og-image.jpg'],
  },
  icons: {
    icon: '/icons/favicon.ico',
    apple: '/icons/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
