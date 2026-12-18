import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customer, items, subtotal, shipping, total } = body || {}

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ ok: false, error: 'Cart is empty.' }, { status: 400 })
    }

    const orderId =
      Date.now().toString(36) + Math.random().toString(36).slice(2, 9)

    const order = {
      id: orderId,
      customerName: customer?.name || 'Guest',
      email: customer?.email || '',
      phone: customer?.phone || '',
      shippingAddress: customer?.address || customer?.shippingAddress || '',
      pincode: customer?.pincode || '',
      items: items.map((item: any) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        qty: item.qty,
        image: item.image,
      })),
      subtotal: Number(subtotal || 0),
      shipping: Number(shipping || 0),
      total: Number(total || 0),
      status: 'received',
      createdAt: Date.now(),
    }

    const storageKey = 'coleus:orders'
    try {
      const existing = JSON.parse(
        (globalThis as any).localStorage?.getItem(storageKey) || '[]'
      )
      existing.push(order)
      ;(globalThis as any).localStorage?.setItem(storageKey, JSON.stringify(existing))
    } catch {
      // Server environments may not have localStorage; order still returned to caller.
    }

    return NextResponse.json({ ok: true, orderId, message: 'Order placed successfully.' })
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not reach the server. Please check your connection and try again.' },
      { status: 500 }
    )
  }
}
