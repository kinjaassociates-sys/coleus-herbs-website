import StarInput from './StarInput'
import { FaRegHandshake } from 'react-icons/fa'

export interface ReviewCardData {
  id: string
  productName?: string
  rating: number
  text: string
  summary?: string
  aiPolished: boolean
  author: { name: string; company?: string }
  createdAt: string
}

interface ReviewCardProps {
  review: ReviewCardData
  showProduct?: boolean
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return ''
  }
}

export default function ReviewCard({ review, showProduct = false }: ReviewCardProps) {
  const initials = review.author.name
    .split(' ')
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <article className="card p-5 md:p-6">
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-full bg-primary-100 text-primary-700 font-bold flex items-center justify-center text-sm flex-shrink-0">
          {initials || '✓'}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-gray-900">{review.author.name}</span>
            {review.author.company && (
              <span className="text-sm text-gray-500">· {review.author.company}</span>
            )}
            {showProduct && review.productName && (
              <span className="text-xs font-medium text-primary-700 bg-primary-50 px-2 py-0.5 rounded-full">
                {review.productName}
              </span>
            )}
          </div>
          <div className="mt-1.5 flex items-center gap-2 flex-wrap">
            <StarInput value={review.rating} readOnly size={16} />
            <span className="text-xs text-gray-400">{formatDate(review.createdAt)}</span>
            {review.aiPolished && (
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <FaRegHandshake size={11} />
                Verified
              </span>
            )}
          </div>
        </div>
      </div>

      {review.summary && (
        <p className="mt-3 text-sm text-gray-500 italic border-l-2 border-primary-200 pl-3">
          {review.summary}
        </p>
      )}

      <p className="mt-3 text-gray-700 leading-relaxed whitespace-pre-line">{review.text}</p>
    </article>
  )
}
