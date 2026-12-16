import type { Metadata } from 'next'
import AdminReviewsClient from './client'

export const metadata: Metadata = {
  title: 'Admin · Review Approval',
  // Noindex + nofollow: the approval console is internal tooling, not
  // crawlable content. (index: false and noindex: true are mutually
  // exclusive in Next.js's metadata type.)
  robots: { index: false, follow: false },
}

export default function AdminReviewsPage() {
  return <AdminReviewsClient />
}
