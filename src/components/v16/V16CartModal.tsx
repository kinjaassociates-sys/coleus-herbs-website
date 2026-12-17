'use client'

import { useEffect, useState, useRef } from 'react'

export default function V16CartModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [cart, setCart] = useState<Record<number, number>>({})
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem('coleus-cart') || '{}'))
    } catch {
      setCart({})
    }
    const handler = () => {
      try {
        setCart(JSON.parse(localStorage.getItem('coleus-cart') || '{}'))
      } catch {
        setCart({})
      }
    }
    window.addEventListener('cart-updated', handler)
    window.addEventListener('coleus-cart-changed', handler)
    return () => {
      window.removeEventListener('cart-updated', handler)
      window.removeEventListener('coleus-cart-changed', handler)
    }
  }, [])

  useEffect(() => {
    if (open && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal()
    }
    if (!open && dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close()
    }
  }, [open])

  const items = Object.entries(cart)
    .map(([id, qty]) => {
      // We can't import products here due to circular deps; use a simple approach
      return { id: Number(id), qty }
    })
    .filter((i) => i.qty > 0)

  // We need to lazy-load products to avoid circular deps
  const [products, setProducts] = useState<Record<number, { name: string; price: number; image: string }>>({})

  useEffect(() => {
    let cancelled = false
    import('@/lib/v16-products').then((mod) => {
      if (cancelled) return
      const map: Record<number, { name: string; price: number; image: string }> = {}
      for (const p of mod.v16Products) {
        map[p.id] = { name: p.name, price: p.price, image: p.image }
      }
      setProducts(map)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const total = items.reduce((sum, item) => sum + (products[item.id]?.price || 0) * item.qty, 0)
  const money = (n: number) => `₹${n.toFixed(2)}`

  const change = (id: number, delta: number) => {
    const next = { ...cart }
    next[id] = (next[id] || 0) + delta
    if (next[id] <= 0) delete next[id]
    localStorage.setItem('coleus-cart', JSON.stringify(next))
    setCart(next)
    window.dispatchEvent(new Event('cart-updated'))
    window.dispatchEvent(new CustomEvent('coleus-cart-changed', { detail: next }))
  }

  const checkout = () => {
    onClose()
    alert('Checkout preview\n\nLive ordering is disabled until merchant, shipping and payment settings are configured. No personal information or payment is collected.')
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="border-0 rounded-[5px] max-w-[min(94vw,540px)] w-full p-6 backdrop:bg-black/50"
    >
      <div className="flex justify-end">
        <button onClick={onClose} className="float-right text-xl bg-transparent border-0 cursor-pointer" aria-label="Close">
          ✕
        </button>
      </div>
      <h2 className="text-2xl font-normal mb-4">Your cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map((item) => {
            const p = products[item.id]
            if (!p) return null
            return (
              <div key={item.id} className="flex gap-3 items-center border-b border-gray-200 py-3">
                <img src={p.image} alt="" className="w-[65px] h-auto object-contain" />
                <div className="flex-1">
                  <p className="font-medium text-sm">{p.name}</p>
                  <p className="text-sm">{money(p.price * item.qty)}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <button onClick={() => change(item.id, -1)} className="bg-white border border-gray-300 px-3 py-1 cursor-pointer text-sm">
                      −
                    </button>
                    <span className="px-2">{item.qty}</span>
                    <button onClick={() => change(item.id, 1)} className="bg-white border border-gray-300 px-3 py-1 cursor-pointer text-sm">
                      +
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
          <h3 className="text-lg mt-4">Subtotal: {money(total)}</h3>
          <p className="text-gray-500 text-xs mt-1">Demo only. Shipping, taxes and actual prices are not configured.</p>
          <button onClick={checkout} disabled={items.length === 0} className="w-full bg-black text-white border-0 rounded-[3px] py-3 mt-4 cursor-pointer disabled:opacity-50">
            Checkout preview
          </button>
        </>
      )}
    </dialog>
  )
}
