/**
 * PayU India Payment Gateway Integration
 * Sandbox: https://sandbox.payu.in/_payment
 * Docs: https://developer.payu.in/docs/
 */

import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/supabase/server'
import crypto from 'crypto'

const db: any = getSupabaseAdmin()

function generatePayUHash(key: string, txnid: string, amount: string, productinfo: string, firstname: string, email: string, salt: string): string {
  const hashString = `${key}|${txnid}|${amount}|${productinfo}|${firstname}|${email}|||||||||||${salt}`
  return crypto.createHash('sha512').update(hashString).digest('hex')
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { items, address, payment_method = 'payu' } = body as {
      items: { product_id: number; qty: number }[]
      address: Record<string, any>
      payment_method: 'payu' | 'cod' | 'enquiry'
    }

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 })
    }

    const productIds: number[] = items.map(i => i.product_id)
    const { data: products } = await db.from('products').select('id, name, slug, image, size, price, mrp, active').in('id', productIds)
    if (!products || products.length !== items.length) {
      return NextResponse.json({ error: 'Some products not found.' }, { status: 400 })
    }

    const productMap = new Map<number, any>()
    for (const p of products as any[]) productMap.set(p.id, p)

    for (const item of items) {
      const p: any = productMap.get(item.product_id)
      if (!p || !p.active) {
        return NextResponse.json({ error: `${p?.name || 'Product'} is unavailable.` }, { status: 400 })
      }
    }

    const { data: inventory } = await db.from('inventory').select('product_id, stock').in('product_id', productIds)
    const stockMap = new Map<number, number>()
    for (const i of (inventory || []) as any[]) stockMap.set(i.product_id, i.stock)

    for (const item of items) {
      const stock = stockMap.get(item.product_id) ?? 0
      if (stock < item.qty) {
        const p: any = productMap.get(item.product_id)
        return NextResponse.json({ error: `Only ${stock} left of ${p?.name || 'Product'}.` }, { status: 400 })
      }
    }

    let subtotal = 0
    const orderItems: any[] = []
    for (const item of items) {
      const p: any = productMap.get(item.product_id)
      const lineTotal = p.price * item.qty
      subtotal += lineTotal
      orderItems.push({
        product_id: p.id,
        product_name: p.name,
        product_slug: p.slug,
        product_image: p.image,
        size: p.size,
        unit_price: p.price,
        mrp: p.mrp,
        qty: item.qty,
        line_total: lineTotal,
      })
    }

    const { data: settings } = await db.from('site_settings').select('key, value').in('key', ['shipping_charge', 'free_shipping_threshold'])
    const settingsMap = new Map<string, number>()
    for (const s of (settings || []) as any[]) {
      settingsMap.set(s.key, typeof s.value === 'string' ? parseFloat(s.value) : s.value)
    }
    const shippingCharge = subtotal >= (settingsMap.get('free_shipping_threshold') || 999) ? 0 : (settingsMap.get('shipping_charge') || 0)
    const total = subtotal + shippingCharge

    const orderNumber = 'COH-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase()
    const { data: order, error: orderError } = await db.from('orders').insert({
      order_number: orderNumber,
      user_id: null,
      customer_name: address?.full_name || 'Guest',
      customer_email: address?.email || '',
      customer_phone: address?.phone || '',
      shipping_name: address?.full_name || '',
      shipping_phone: address?.phone || '',
      shipping_line1: address?.line1 || '',
      shipping_line2: address?.line2 || null,
      shipping_city: address?.city || '',
      shipping_district: address?.district || null,
      shipping_state: address?.state || '',
      shipping_pincode: address?.pincode || '',
      shipping_country: address?.country || 'India',
      payment_method,
      payment_status: 'pending',
      status: 'pending',
      payu_merchant_key: process.env.PAYU_MERCHANT_KEY || process.env.PAYU_KEY,
      payu_amount: total,
      payu_status: 'initiated',
      subtotal,
      shipping_charge: shippingCharge,
      discount_amount: 0,
      total,
    }).select().single()

    if (orderError || !order) {
      return NextResponse.json({ error: 'Failed to create order.' }, { status: 500 })
    }

    const oiPayload = orderItems.map((oi: any) => ({ ...oi, order_id: order.id }))
    await db.from('order_items').insert(oiPayload)

    for (const item of items) {
      const pid = item.product_id
      const stockRow = stockMap.get(pid)
      const newStock = (stockRow ?? 0) - item.qty
      if (newStock >= 0) {
        await db.from('inventory').update({ stock: newStock }).eq('product_id', pid)
      }
    }

    if (payment_method === 'payu') {
      const payuKey = process.env.PAYU_MERCHANT_KEY || process.env.PAYU_KEY
      const payuSalt = process.env.PAYU_MERCHANT_SALT || process.env.PAYU_SALT
      const payuBaseUrl = process.env.PAYU_MODE === 'production' ? 'https://secure.payu.in/_payment' : 'https://sandbox.payu.in/_payment'

      if (!payuKey || !payuSalt) {
        return NextResponse.json({ error: 'PayU is not configured.' }, { status: 500 })
      }

      const txnid = order.id
      const productinfo = 'COLEUS HERBS Order'
      const firstname = address?.full_name || 'Customer'
      const email = address?.email || ''
      const amount = total.toFixed(2)
      const hash = generatePayUHash(payuKey, txnid, amount, productinfo, firstname, email, payuSalt)

      return NextResponse.json({
        ok: true,
        orderId: order.id,
        order_number: order.order_number,
        payu: {
          key: payuKey,
          txnid,
          amount,
          productinfo,
          firstname,
          email,
          hash,
          surl: `${process.env.NEXT_PUBLIC_SITE_URL}/api/payu/callback?status=success&order_id=${order.id}`,
          furl: `${process.env.NEXT_PUBLIC_SITE_URL}/api/payu/callback?status=failure&order_id=${order.id}`,
          url: payuBaseUrl,
        },
      })
    }

    return NextResponse.json({
      ok: true,
      orderId: order.id,
      order_number: order.order_number,
      message: 'Order placed successfully.',
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const token = authHeader.slice(7)
    const { data: { user } } = await db.auth.getUser(token)
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: orders } = await db.from('orders').select('*, order_items(*)').eq('user_id', user.id).order('created_at', { ascending: false })

    return NextResponse.json({ ok: true, orders: orders || [] })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
