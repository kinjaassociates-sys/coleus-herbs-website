'use client'

import { useState, useEffect } from 'react'

type Review = { name: string; title: string; body: string; rating: number }
type ReviewsMap = Record<string, Review[]>

function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c))
}

export default function V16ReviewsSection({ productId }: { productId: number }) {
  const [reviews, setReviews] = useState<ReviewsMap>({})
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', title: '', body: '', rating: 5 })

  useEffect(() => {
    try {
      setReviews(JSON.parse(localStorage.getItem('coleus-reviews-v1') || '{}'))
    } catch {
      setReviews({})
    }
  }, [])

  const productReviews = reviews[productId] || []
  const n = productReviews.length
  const avg = n ? productReviews.reduce((sum, r) => sum + r.rating, 0) / n : 0

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.title || !formData.body) return
    const next = { ...reviews }
    next[productId] = [{ ...formData, rating: Number(formData.rating) }, ...(next[productId] || [])]
    setReviews(next)
    localStorage.setItem('coleus-reviews-v1', JSON.stringify(next))
    setFormData({ name: '', title: '', body: '', rating: 5 })
    setShowForm(false)
  }

  return (
    <section className="customer-reviews mt-12 mx-auto max-w-[1100px] border-b border-gray-200 py-5 px-0">
      <h2 className="text-center font-normal text-[22px] m-0 mb-6">Customer Reviews</h2>
      <div className="review-summary grid grid-cols-1 md:grid-cols-3 items-center text-center">
        <div className="p-3">
          <span className="text-[#108374] text-[17px] whitespace-nowrap">
            {'★'.repeat(Math.round(avg))}{'☆'.repeat(5 - Math.round(avg))}
          </span>
          <br />
          {n ? avg.toFixed(2) + ' out of 5' : 'Not rated yet'}
          <br />
          Based on {n} review{n === 1 ? '' : 's'}
        </div>
        <div className="p-3 border-l border-r border-gray-200">
          {[5, 4, 3, 2, 1].map((k) => {
            const count = productReviews.filter((x) => x.rating === k).length
            const pct = n ? (100 * count) / n : 0
            return (
              <div key={k} className="flex items-center gap-3 justify-center my-1">
                <span className="text-[#108374] whitespace-nowrap">{'★'.repeat(k)}{'☆'.repeat(5 - k)}</span>
                <div className="rating-track h-3 bg-gray-200 w-[120px]">
                  <span className="block h-full bg-[#108374]" style={{ width: `${pct}%` }} />
                </div>
                <span>{count}</span>
              </div>
            )
          })}
        </div>
        <div className="p-3">
          <button onClick={() => setShowForm(!showForm)} className="review-button w-[200px] max-w-full cursor-pointer">
            Write a review
          </button>
        </div>
      </div>
      {showForm && (
        <form onSubmit={submit} className="review-form max-w-[540px] mx-auto mt-5 text-left">
          <label className="block mb-3">
            Name
            <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required maxLength={80} className="block w-full mt-1 px-3 py-2.5 border border-gray-400 rounded" />
          </label>
          <label className="block mb-3">
            Rating
            <select value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })} className="block w-full mt-1 px-3 py-2.5 border border-gray-400 rounded">
              {[5, 4, 3, 2, 1].map((k) => (
                <option key={k} value={k}>{k} star{k === 1 ? '' : 's'}</option>
              ))}
            </select>
          </label>
          <label className="block mb-3">
            Review title
            <input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required maxLength={120} className="block w-full mt-1 px-3 py-2.5 border border-gray-400 rounded" />
          </label>
          <label className="block mb-3">
            Your review
            <textarea value={formData.body} onChange={(e) => setFormData({ ...formData, body: e.target.value })} required maxLength={1500} className="block w-full mt-1 px-3 py-2.5 border border-gray-400 rounded min-h-[100px]" />
          </label>
          <button type="submit" className="review-button cursor-pointer">Submit review</button>
        </form>
      )}
      <p className="review-note text-center text-gray-500 text-[12px] mt-4">Preview: reviews are saved on this browser only.</p>
      {productReviews.map((r, i) => (
        <article key={i} className="review-entry border-t border-gray-200 py-4 px-2.5 overflow-wrap-anywhere">
          <span className="text-[#108374]">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
          <h3 className="text-base font-medium mt-1">{escapeHtml(r.title)}</h3>
          <p>{escapeHtml(r.body)}</p>
          <small className="text-gray-500">{escapeHtml(r.name)}</small>
        </article>
      ))}
    </section>
  )
}
