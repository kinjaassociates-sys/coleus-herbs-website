/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // Production deployment settings
  output: 'standalone',
  compress: true,
  poweredByHeader: false,
  // Environment variables
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com',
    NEXT_PUBLIC_COMPANY_NAME: process.env.NEXT_PUBLIC_COMPANY_NAME || 'COLEUS HERBS PRIVATE LIMITED',
  },
  async redirects() {
    return [
      { source: '/products/neem-powder', destination: '/products/neem-powder', permanent: true },
      { source: '/products/multani-mitti', destination: '/products/multani-mitti-powder', permanent: true },
      { source: '/products/charcoal-face-wash', destination: '/products/charcoal-face-wash-with-aloe-vera', permanent: true },
      { source: '/products/hair-color', destination: '/products/hair-color-3-0-brown', permanent: true },
      { source: '/products/body-lotion', destination: '/products/honey-almonds-body-lotion', permanent: true },
      { source: '/products/complete-hair-care-combo', destination: '/products/complete-hair-care-combo-5-products', permanent: true },
      { source: '/products/rose-water-skin-toner', destination: '/products/rose-water-skin-toner-face-mist', permanent: true },
      { source: '/products/licorice-powder', destination: '/products/mulethi-powder', permanent: true },
      { source: '/products/complete-skin-care-combo', destination: '/products/complete-skin-care-combo-6-products', permanent: true },
    ]
  },
}

module.exports = nextConfig
