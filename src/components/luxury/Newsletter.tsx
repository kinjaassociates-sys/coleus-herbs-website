'use client'

import { useState, FormEvent } from 'react'
import { FaArrowRight, FaEnvelope, FaCheck } from 'react-icons/fa'
import { Kicker } from './primitives'
import Reveal from './Reveal'

/**
 * Newsletter subscription — a real, working sign-up that POSTs to
 * /api/newsletter (Upstash-backed with an in-memory dev fallback). Shows the
 * success state inline; never a fake "subscribed" claim.
 *
 * Aman-matched: light band (white / soft gray), black ink text, teal accents.
 */
export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const json = (await res.json()) as {
        ok: boolean
        message?: string
        alreadySubscribed?: boolean
      }
      if (!res.ok || !json.ok) {
        setStatus('error')
        setMessage(json.message || 'Something went wrong — please try again.')
        return
      }
      setStatus('success')
      setMessage(json.message || 'Thank you for subscribing!')
      setEmail('')
    } catch {
      setStatus('error')
      setMessage('Something went wrong — please try again.')
    }
  }

  return (
    <section className="bg-cream border-t border-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-20 text-center">
        <Reveal>
          <Kicker>Stay in the Loop</Kicker>
          <h2 className="text-3xl md:text-4xl font-sans font-semibold tracking-tight text-gray-900 leading-tight mt-4 mb-4">
            Join the COLEUS HERBS newsletter
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            New botanicals, seasonal recipes, and early access to offers. One thoughtful
            email now and then — no spam, unsubscribe anytime.
          </p>

          {status === 'success' ? (
            <div className="mt-8 inline-flex items-center gap-3 px-6 py-4 bg-gold-50 border border-gold-200 rounded-full text-gray-800">
              <FaCheck className="text-gold-500" />
              <span className="text-sm md:text-base">{message}</span>
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="mt-8 mx-auto max-w-md flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Email address"
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 rounded-full focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 transition"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Subscribing…' : <>Subscribe <FaArrowRight size={13} /></>}
              </button>
            </form>
          )}

          {status === 'error' && <p className="mt-4 text-sm text-discount-500">{message}</p>}
        </Reveal>
      </div>
    </section>
  )
}
