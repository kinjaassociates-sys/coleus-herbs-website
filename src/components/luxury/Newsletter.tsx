'use client'

import { useState, FormEvent } from 'react'
import { FaArrowRight, FaEnvelope, FaCheck } from 'react-icons/fa'
import { Kicker, GoldDivider } from './primitives'
import Reveal from './Reveal'

/**
 * Newsletter subscription — a real, working sign-up that POSTs to
 * /api/newsletter (Upstash-backed with an in-memory dev fallback). Shows the
 * success state inline; never a fake "subscribed" claim.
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
    <section className="relative bg-primary-950 overflow-hidden">
      {/* Ambient glow + botanical texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.12]">
        <div className="absolute -top-16 left-10 text-8xl select-none">🌿</div>
        <div className="absolute bottom-6 right-10 text-7xl select-none">🍃</div>
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center">
        <Reveal>
          <Kicker light>Stay in the Loop</Kicker>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif font-semibold text-ivory leading-tight mt-4 mb-4">
            Join the COLEUS HERBS newsletter
          </h2>
          <p className="text-ivory/70 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            New botanicals, seasonal recipes, and early access to offers. One thoughtful
            email now and then — no spam, unsubscribe anytime.
          </p>

          <GoldDivider />

          {status === 'success' ? (
            <div className="mt-10 inline-flex items-center gap-3 px-6 py-4 bg-white/5 border border-gold-400/40 rounded-full text-ivory">
              <FaCheck className="text-gold-400" />
              <span className="text-sm md:text-base">{message}</span>
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="mt-10 mx-auto max-w-md flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/40" size={15} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Email address"
                  className="w-full pl-11 pr-4 py-3.5 bg-white/10 border border-ivory/20 text-ivory placeholder:text-ivory/40 rounded-full focus:outline-none focus:ring-2 focus:ring-gold-500/60 focus:border-transparent transition"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gold-500 text-primary-950 font-semibold rounded-full hover:bg-gold-400 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Subscribing…' : <>Subscribe <FaArrowRight size={13} /></>}
              </button>
            </form>
          )}

          {status === 'error' && <p className="mt-4 text-sm text-gold-300">{message}</p>}
        </Reveal>
      </div>
    </section>
  )
}
