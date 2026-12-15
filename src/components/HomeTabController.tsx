'use client'

import { useEffect } from 'react'
import { useHomeHash } from '@/lib/homeHash'

/**
 * Hash-driven tab controller for the homepage.
 *
 * The homepage section groups are rendered server-side (SEO-safe) but start
 * hidden, so the initial load shows only the Hero. When the active tab changes
 * (a real nav click, back/forward, or programmatic hash change) the matching
 * group is revealed and the others hidden.
 *
 * Uses the shared useHomeHash() hook, which reacts to every tab-mutation
 * source: nav-link click events, native/programmatic hash changes, and
 * back/forward navigation.
 */
export default function HomeTabController() {
  const active = useHomeHash()

  useEffect(() => {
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
  }, [active])

  return null
}
