'use client'

import { useRef, useState } from 'react'

interface StarInputProps {
  value: number
  onChange?: (value: number) => void
  size?: number
  readOnly?: boolean
  label?: string
}

export default function StarInput({
  value,
  onChange,
  size = 24,
  readOnly = false,
  label = 'star rating',
}: StarInputProps) {
  const [hover, setHover] = useState(0)
  const [focused, setFocused] = useState(false)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const shown = hover || value
  const interactive = !readOnly && !!onChange

  return (
    <div
      className="inline-flex items-center gap-0.5"
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={interactive ? label : `${value} out of 5 stars`}
      style={{ color: '#f59e0b' }}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= shown
        const Star = (
          <svg
            key={star}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={1.6}
            aria-hidden="true"
            className={filled ? '' : 'text-gray-300'}
          >
            <path d="M12 2.5l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.52l-5.9 3.1 1.13-6.57L2.45 9.44l6.6-.96L12 2.5z" />
          </svg>
        )
        if (!interactive) {
          return <span key={star}>{Star}</span>
        }
        return (
          <button
            key={star}
            ref={(el) => {
              refs.current[star - 1] = el
            }}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            onClick={() => onChange?.(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="p-0.5 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
          >
            {Star}
          </button>
        )
      })}
      {interactive && (
        <span className="ml-2 text-sm text-gray-500" aria-live="polite">
          {hover ? `${hover} / 5` : value ? `${value} / 5` : 'Rate'}
        </span>
      )}
      {focused && <span className="sr-only">Use the star buttons to set your rating.</span>}
    </div>
  )
}
