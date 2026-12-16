'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

/**
 * WelcomePopup — luxury "Heritage Botanical" first-visit popup.
 *
 * Shows once per session on the homepage: a deep-forest overlay with an
 * ivory card, gold hairline accents, Playfair Display headings and a
 * smooth fade-in. "Explore Now" takes the visitor to the products page.
 *
 * Lives under src/components/luxury/ so it rolls back with the rest of
 * the premium layer (delete the folder + remove it from page.tsx).
 */
const SESSION_KEY = 'coleus-welcome-popup-shown'

/** Presentational dialog. `open` is controlled by the caller. */
export function WelcomePopupDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  // Lock body scroll + focus the close button while the popup is visible.
  useEffect(() => {
    if (!open) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#0F552C]/80 backdrop-blur-sm animate-fade-in"
    >
      {/* Card — smooth fade + gentle scale-up on entrance */}
      <div className="relative w-full max-w-md bg-ivory rounded-2xl border border-gold-300/40 shadow-2xl overflow-hidden animate-popup-in">
        {/* Gold hairline top accent */}
        <div className="h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

        {/* Close (×) button */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="px-6 sm:px-10 pt-10 sm:pt-12 pb-8 sm:pb-10 flex flex-col items-center text-center">
          {/* Botanical mark */}
          <div className="w-14 h-14 rounded-full bg-primary-700/10 border border-gold-400/50 flex items-center justify-center mb-5">
            <svg viewBox="0 0 24 24" className="w-7 h-7 text-primary-700" fill="none" aria-hidden="true">
              <path
                d="M12 21c0-6 0-9 0-11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M12 10C12 5.5 9 3 5 3c0 4.5 3 7 7 7Zm0 0c0-4.5 3-7 7-7 0 4.5-3 7-7 7Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-gold-600 mb-3">
            Welcome
          </span>

          <h2
            id="welcome-popup-title"
            className="text-2xl sm:text-3xl font-serif font-semibold text-gray-900 leading-tight"
          >
            Welcome to Coleus Herbs!
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
            We&apos;re delighted to have you here. Discover the goodness of nature with us!
          </p>

          {/* Gold hairline divider */}
          <div className="flex items-center justify-center gap-3 my-6">
            <span className="block h-px w-10 bg-gold-400/60" />
            <span className="block w-1.5 h-1.5 rotate-45 bg-gold-500" />
            <span className="block h-px w-10 bg-gold-400/60" />
          </div>

          <a
            href="/products"
            onClick={onClose}
            className="inline-flex items-center justify-center px-8 py-3.5 bg-gold-500 text-white font-semibold tracking-wide text-sm uppercase rounded-full shadow-md hover:bg-gold-600 hover:shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
          >
            Explore Now
          </a>
        </div>
      </div>
    </div>
  )
}

/**
 * Drop-in wrapper for the homepage. Shows the dialog once per browser
 * session — a fresh visit (tab/window reopened) sees it again on first
 * open, but a single session doesn't get nagged by it a second time.
 * Delayed ~500ms so the hero has settled before the overlay fades in.
 */
export default function WelcomePopup() {
  const [open, setOpen] = useState(false)
  const openOnce = useCallback(() => {
    if (typeof window === 'undefined') return
    if (window.sessionStorage.getItem(SESSION_KEY)) return
    window.sessionStorage.setItem(SESSION_KEY, '1')
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const t = window.setTimeout(openOnce, 500)
    return () => window.clearTimeout(t)
  }, [openOnce])

  return <WelcomePopupDialog open={open} onClose={close} />
}
