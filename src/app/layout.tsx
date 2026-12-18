import type { Metadata } from 'next'
import { COMPANY_INFO } from '@/lib/company'
import { CartProvider } from '@/lib/cart/CartProvider'
import { RatingsProvider } from '@/lib/reviews/RatingsProvider'
import SupabaseProvider from '@/components/SupabaseProvider'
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
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com',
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
  // No global canonical here: hard-coding '/' would make every page declare
  // itself a duplicate of home and cause de-indexing. Next.js generates a
  // per-page canonical from the route, and product pages set their own.
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_INFO.name,
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com',
    logo: COMPANY_INFO.logo,
    description: 'Leading supplier of premium herbal products, Ayurvedic ingredients, and natural wellness solutions. B2B, wholesale, and export partner.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY_INFO.address.street,
      addressLocality: COMPANY_INFO.address.city,
      addressRegion: COMPANY_INFO.address.state,
      postalCode: COMPANY_INFO.address.pincode,
      addressCountry: 'IN',
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: COMPANY_INFO.plantAddress.label,
        value: COMPANY_INFO.plantAddress.location,
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: COMPANY_INFO.email,
      contactType: 'sales',
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [
      COMPANY_INFO.social.facebook,
      COMPANY_INFO.social.instagram,
      COMPANY_INFO.social.linkedin,
    ],
  }

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: COMPANY_INFO.name,
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com',
    description: 'Leading supplier of premium herbal products, Ayurvedic ingredients, and natural wellness solutions.',
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.name,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'}/products?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>
        <SupabaseProvider>
          <CartProvider>
            <RatingsProvider>{children}</RatingsProvider>
          </CartProvider>
        </SupabaseProvider>
      </body>
    </html>
  )
}
