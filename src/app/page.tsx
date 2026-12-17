import { Metadata } from 'next'
import { COMPANY_INFO } from '@/lib/company'
import V16HomePage from '@/components/v16/V16HomePage'

export const metadata: Metadata = {
  title: `${COMPANY_INFO.name} | Herbal Care`,
  description: `Explore ${COMPANY_INFO.name} herbal powders and personal care products.`,
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com',
  },
}

export default function Home() {
  return <V16HomePage />
}
