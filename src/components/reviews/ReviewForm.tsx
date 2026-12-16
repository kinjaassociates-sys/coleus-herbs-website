'use client'

import { useState, FormEvent } from 'react'
import { products } from '@/lib/products'
import StarInput from './StarInput'
import { FaCheckCircle, FaLeaf } from 'react-icons/fa'

interface ReviewFormProps {
  /** Pre-select a product (used on product pages). */
  initialProductSlug?: string
  compact?: boolean
}

type Result =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'done'; message: string }
  | { kind: 'error'; message: string }

export default function ReviewForm({ initialProductSlug, compact = false }: ReviewFormProps) {
  const [result, setResult] = useState<Result>({ kind: 'idle' })

  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [productSlug, setProductSlug] = useState(
    initialProductSlug && products.some((p) => p.slug === initialProductSlug)
      ? initialProductSlug
      : products[0]?.slug ?? '',
  )
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')
  const [consent, setConsent] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (result.kind === 'sending') return

    if (!name.trim() || !text.trim() || rating < 1 || !consent) return

    setResult({ kind: 'sending' })
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim() || undefined,
          productSlug,
          rating,
          text: text.trim(),
          consent,
        }),
      })
      const json = (await res.json().catch(() => ({}))) as {
        ok: boolean
        message?: string
        error?: string
      }
      if (json.ok) {
        setResult({ kind: 'done', message: json.message ?? 'Thank you!' })
        setName('')
        setCompany('')
        setRating(0)
        setText('')
        setConsent(false)
      } else {
        setResult({ kind: 'error', message: json.error ?? 'Something went wrong.' })
      }
    } catch {
      setResult({ kind: 'error', message: 'Could not reach the server. Please try again.' })
    }
  }

  if (result.kind === 'done') {
    return (
      <div className="text-center py-8">
        <FaCheckCircle className="text-primary-600 text-4xl mx-auto mb-3" />
        <h3 className="text-xl font-bold text-gray-900 mb-2">Thank you!</h3>
        <p className="text-gray-600 max-w-md mx-auto">{result.message}</p>
        <button
          type="button"
          onClick={() => setResult({ kind: 'idle' })}
          className="mt-5 text-sm font-medium text-primary-600 hover:text-primary-700 underline"
        >
          Write another review
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="review-name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Your Name *
          </label>
          <input
            id="review-name"
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="input-field"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="review-company" className="block text-sm font-medium text-gray-700 mb-1.5">
            Company (optional)
          </label>
          <input
            id="review-company"
            type="text"
            maxLength={80}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your company / brand"
            className="input-field"
            autoComplete="organization"
          />
        </div>
      </div>

      <div>
        <label htmlFor="review-product" className="block text-sm font-medium text-gray-700 mb-1.5">
          Product *
        </label>
        <select
          id="review-product"
          value={productSlug}
          onChange={(e) => setProductSlug(e.target.value)}
          className="input-field"
          required
        >
          {products.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <span className="block text-sm font-medium text-gray-700 mb-1.5">
          Your Rating *
        </span>
        <StarInput value={rating} onChange={setRating} size={30} label="Your rating" />
        {rating < 1 && (
          <p className="mt-1 text-xs text-gray-400">Tap a star to rate (1–5)</p>
        )}
      </div>

      <div>
        <label htmlFor="review-text" className="block text-sm font-medium text-gray-700 mb-1.5">
          Your Feedback *
        </label>
        <textarea
          id="review-text"
          required
          rows={compact ? 3 : 5}
          maxLength={2000}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tell other customers about your experience with this product — quality, purity, packaging, delivery, value."
          className="input-field resize-none"
        />
        <div className="flex items-center justify-between mt-1">
          <p className="text-xs text-gray-400">
            {text.length}/2000 characters · minimum 20
          </p>
        </div>
      </div>

      <label className="flex items-start gap-3 text-sm text-gray-600 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-primary-600"
        />
        <span>
          I confirm the above information about me is accurate, my review reflects my genuine
          experience, and I consent to it being published on the website after review. *
        </span>
      </label>

      {result.kind === 'error' && (
        <div
          role="alert"
          className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3"
        >
          {result.message}
        </div>
      )}

      <button
        type="submit"
        disabled={result.kind === 'sending'}
        className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {result.kind === 'sending' ? 'Submitting…' : 'Submit Review'}
      </button>

      <p className="text-xs text-gray-400 flex items-center gap-1.5">
        <FaLeaf size={12} className="text-primary-500" />
        Only genuine customer reviews are accepted. Your review is checked and approved by our
        team before it appears on the website.
      </p>
    </form>
  )
}
