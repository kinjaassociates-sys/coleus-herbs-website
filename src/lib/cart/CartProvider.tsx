'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getProductBySlug, type Product } from '@/lib/products'
import { getV16ProductById, type V16Product } from '@/lib/v16-products'

export interface CartItem {
  slug: string
  /** Headline variant size the price applies to (e.g. "100g"). */
  size?: string
  qty: number
}

export interface ResolvedCartItem extends CartItem {
  product: Product | V16Product
  /** true when item came from V16 catalog */
  isV16?: boolean
  /** Unit price in ₹ for the chosen variant (0 when B2B / on-enquiry). */
  unitPrice: number
}

interface CartContextValue {
  items: CartItem[]
  /** Items joined with their live product data (drops unknown slugs). */
  resolved: ResolvedCartItem[]
  count: number
  /** Sum of priced items (excludes B2B / on-enquiry products). */
  total: number
  hasPricedItems: boolean
  add: (slug: string, size?: string, qty?: number) => void
  addV16: (v16Id: number, qty?: number) => void
  remove: (slug: string, size?: string) => void
  removeV16: (v16Id: number) => void
  setQty: (slug: string, size: string | undefined, qty: number) => void
  setQtyV16: (v16Id: number, qty: number) => void
  clear: () => void
  clearV16: () => void
  /** Bumped on every add so drawers can animate + close. */
  lastAddedKey: string | null
  clearLastAdded: () => void
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = 'coleus:cart'

function keyOf(slug: string, size?: string) {
  return `${slug}::${size ?? ''}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [lastAddedKey, setLastAddedKey] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  // Hydrate from localStorage once on mount (SSR-safe).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true)
  }, [])

  // Persist on change (after hydration).
  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* ignore quota */
    }
  }, [items, hydrated])

  const resolved = useMemo<ResolvedCartItem[]>(() => {
    const out: ResolvedCartItem[] = []
    for (const it of items) {
      const slugStr = String(it.slug)
      let product: Product | V16Product | undefined = getProductBySlug(slugStr)
      let isV16 = false
      if (!product && /^\d+$/.test(slugStr)) {
        const v16Product = getV16ProductById(Number(slugStr))
        if (v16Product) {
          product = v16Product
          isV16 = true
        }
      }
      if (!product) continue
      let unitPrice = 0
      if (isV16) {
        const v = product as V16Product
        if (v.price) unitPrice = v.price
      } else {
        const p = product as Product
        if (it.size) {
          const tier = p.bulkPrices?.find((b) => b.size === it.size)
          if (tier) unitPrice = tier.pricePerKg
        }
        if (unitPrice === 0 && p.pricing && (!it.size || it.size === p.pricing.size)) {
          unitPrice = p.pricing.price
        }
      }
      out.push({ ...it, product: product as Product | V16Product, isV16, unitPrice })
    }
    return out
  }, [items])

  const count = useMemo(() => items.reduce((n, i) => n + i.qty, 0), [items])
  const total = useMemo(
    () => resolved.reduce((sum, i) => sum + i.unitPrice * i.qty, 0),
    [resolved],
  )
  const hasPricedItems = useMemo(
    () => resolved.some((i) => i.unitPrice > 0),
    [resolved],
  )

  const add = useCallback((slug: string, size?: string, qty = 1) => {
    setItems((prev) => {
      const key = keyOf(slug, size)
      const existing = prev.find((i) => keyOf(i.slug, i.size) === key)
      if (existing) {
        return prev.map((i) =>
          keyOf(i.slug, i.size) === key ? { ...i, qty: i.qty + qty } : i,
        )
      }
      return [...prev, { slug, size, qty }]
    })
    setLastAddedKey(keyOf(slug, size))
    setIsOpen(true)
  }, [])

  const addV16 = useCallback((v16Id: number, qty = 1) => {
    setItems((prev) => {
      const key = keyOf(String(v16Id), undefined)
      const existing = prev.find((i) => keyOf(i.slug, i.size) === key)
      if (existing) {
        return prev.map((i) => keyOf(i.slug, i.size) === key ? { ...i, qty: i.qty + qty } : i)
      }
      return [...prev, { slug: String(v16Id), size: undefined, qty }]
    })
    setLastAddedKey(keyOf(String(v16Id), undefined))
    setIsOpen(true)
  }, [])

  const remove = useCallback((slug: string, size?: string) => {
    setItems((prev) => prev.filter((i) => keyOf(i.slug, i.size) !== keyOf(slug, size)))
  }, [])

  const removeV16 = useCallback((v16Id: number) => {
    remove(String(v16Id), undefined)
  }, [remove])

  const setQty = useCallback((slug: string, size: string | undefined, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => keyOf(i.slug, i.size) !== keyOf(slug, size))
        : prev.map((i) =>
            keyOf(i.slug, i.size) === keyOf(slug, size) ? { ...i, qty } : i,
          ),
    )
  }, [])

  const setQtyV16 = useCallback((v16Id: number, qty: number) => {
    setQty(String(v16Id), undefined, qty)
  }, [setQty])

  const clear = useCallback(() => setItems([]), [])
  const clearV16 = useCallback(() => {
    setItems((prev) => prev.filter((i) => !/^\d+$/.test(i.slug)))
  }, [])
  const clearLastAdded = useCallback(() => setLastAddedKey(null), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const value: CartContextValue = {
    items,
    resolved,
    count,
    total,
    hasPricedItems,
    add,
    addV16,
    remove,
    removeV16,
    setQty,
    setQtyV16,
    clear,
    clearV16,
    lastAddedKey,
    clearLastAdded,
    isOpen,
    openCart,
    closeCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
