'use client'

import { useEffect } from 'react'

/**
 * Hash-driven tab controller for the homepage.
 *
 * The homepage section groups are rendered server-side (SEO-safe) but start with
 * the native `hidden` attribute, so the initial load shows only the Hero. When the
 * URL hash matches a tab, that group is revealed and the others hidden; clicking
 * another nav item switches tabs. No hash / unknown / #home => all hidden => Hero.
 *
 * It toggles the native `hidden` attribute directly (no React state / no
 * re-render), so hidden tabs take no layout space and there is no blank gap.
 */
const HOME_TABS = ['about', 'products', 'quality', 'b2b', 'contact']

export default function HomeTabController() {
  useEffect(() => {
    const apply = () => {
      const hash = (window.location.hash || '').replace(/^#/, '')
      const active = HOME_TABS.includes(hash) ? hash : null

      document.querySelectorAll<HTMLElement>('[data-tab]').forEach((el) => {
        el.hidden = el.dataset.tab !== active
      })

      if (active) {
        requestAnimationFrame(() => {
          document
            .querySelector<HTMLElement>(`[data-tab="${active}"]`)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    apply()
    window.addEventListener('hashchange', apply)
    return () => window.removeEventListener('hashchange', apply)
  }, [])

  return null
}
