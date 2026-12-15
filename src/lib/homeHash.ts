'use client'

import { useEffect, useState } from 'react'

/**
 * Homepage tab routing — a single source of truth shared by the
 * HomeTabController and the Navbar so they always agree on the active tab.
 *
 * Why three triggers:
 *  - A nav click on the homepage is a `next/link` to `#<tab>`. Next.js
 *    performs it with `history.pushState`, which does NOT fire `hashchange`,
 *    so we dispatch a lightweight CustomEvent from the link's onClick.
 *    (We deliberately do NOT monkey-patch window.history — that collides
 *    with Next.js's own router interception and triggers React
 *    useInsertionEffect scheduling warnings.)
 *  - `popstate` covers browser back/forward between tab entries.
 *  - `hashchange` covers programmatic / native hash changes (and deep-links
 *    to a URL that already carries `#<tab>` are read on mount).
 */
export const HOME_TABS = ['about', 'products', 'quality', 'b2b', 'contact'] as const
export type HomeTab = (typeof HOME_TABS)[number]

const TAB_EVENT = 'coleus:home-tab'

type TabEventDetail = { value: HomeTab | null }

/** Call from a homepage nav link's onClick to open the tab (or pass null for "hero only"). */
export function notifyHomeTab(tab: HomeTab | null) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent<TabEventDetail>(TAB_EVENT, { detail: { value: tab } }))
}

function readTab(): HomeTab | null {
  if (typeof window === 'undefined') return null
  const h = (window.location.hash || '').replace(/^#/, '')
  return (HOME_TABS as readonly string[]).includes(h) ? (h as HomeTab) : null
}

/** Returns the active homepage tab (or null for "hero only"). */
export function useHomeHash(): HomeTab | null {
  const [tab, setTab] = useState<HomeTab | null>(readTab)

  useEffect(() => {
    const update = () => setTab(readTab())
    const onTabEvent = (e: Event) => {
      const d = (e as CustomEvent<TabEventDetail>).detail
      // An explicit `null` payload means "reset to hero only" — honor it
      // rather than re-reading the (still stale) URL hash.
      setTab(d ? d.value : readTab())
    }
    window.addEventListener('hashchange', update)
    window.addEventListener('popstate', update)
    window.addEventListener(TAB_EVENT, onTabEvent)
    update()
    return () => {
      window.removeEventListener('hashchange', update)
      window.removeEventListener('popstate', update)
      window.removeEventListener(TAB_EVENT, onTabEvent)
    }
  }, [])

  return tab
}
