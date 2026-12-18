import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/supabase/server'
import crypto from 'crypto'

/**
 * POST /api/razorpay/order
 * Body: { items: [{ product_id, qty }], address: {...}, coupon_code?: string, payment_method: 'online'|'cod' }
 *
 * Returns Razorpay order for online, or direct order for COD.
 * Server-side price verification: re-reads price from products table.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { items, address, coupon_code, payment_method = 'online' } = body as {
      items: { product_id: number; qty: number }[]
      address: Record<string, any>
      coupon_code?: string
      payment_method: 'online' | 'cod'
    }

    if (!items?.length) return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 })

    // Load products and verify prices server-side
    const productIds = items.map(i => i.product_id)
    const { data: products, error: prodErr } = await supabaseAdmin
      .from('products')
      .select('id, name, slug, image, size, price, mrp, active')
      .in('id', productIds)

    if (prodErr || !products) return NextResponse.json({ error: 'Failed to load products.' }, { status: 500 })

    const productMap = new Map(products.map(p => [p.id, p]))
    for (const item of items) {
      const p = productMap.get(item.product_id)
      if (!p) return NextResponse.json({ error: `Product ${item.product_id} not found.` }, { status: 404 })
      if (!p.active) return NextResponse.json({ error: `${p.name} is unavailable.` }, { status: 400 })
    }

    // Verify stock
    const { data: inventory, error: invErr } = await supabaseAdmin
      .from('inventory')
      .select('product_id, stock')
      .in('product_id', productIds)

    if (invErr) return NextResponse.json({ error: 'Failed to check inventory.' }, { status: 500 })

    const stockMap = new Map((inventory || []).map(i => [i.product_id, i.stock]))
    for (const item of items) {
      const stock = stockMap.get(item.product_id) ?? 0
      if (stock < item.qty) {
        const p = productMap.get(item.product_id)!
        return NextResponse.json({ error: `Only ${stock} left of ${p.name}.` }, { status: 400 })
      }
    }

    // Calculate totals
    let subtotal = 0
    const orderItems = items.map(item => {
      const p = productMap.get(item.product_id)!
      const lineTotal = p.price * item.qty
      subtotal += lineTotal
      return { product_id: p.id, product_name: p.name, product_slug: p.slug, product_image: p.image, size: p.size, unit_price: p.price, mrp: p.mrp, qty: item.qty, line_total: lineTotal }
    })

    // Coupon
    let discountAmount = 0
    let couponId: number | null = null
    if (coupon_code) {
      const { data: coupon, error: coupErr } = await supabaseAdmin
        .from('coupons')
        .select('*')
        .eq('code', coupon_code.toUpperCase())
        .eq('active', true)
        .single()

      if (!coupErr && coupon) {
        const now = new Date()
        if (coupon.starts_at && new Date(coupon.starts_at) > now) return NextResponse.json({ error: 'Coupon not active yet.' }, { status: 400 })
        if (coupon.expires_at && new Date(coupon.expires_at) < now) return NextResponse.json({ error: 'Coupon expired.' }, { status: 400 })
        if (coupon.usage_limit && coupon.used_count >= coupon.usage_limit) return NextResponse.json({ error: 'Coupon fully used.' }, { status: 400 })
        if (subtotal < coupon.min_amount) return NextResponse.json({ error: `Minimum order ₹${coupon.min_amount} for this coupon.` }, { status: 400 })

        if (coupon.type === 'percent') {
          discountAmount = (subtotal * coupon.value) / 100
          if (coupon.max_discount) discountAmount = Math.min(discountAmount, coupon.max_discount)
        } else {
          discountAmount = coupon.value
        }
        couponId = coupon.id
      }
    }

    // Shipping
    const { data: settings } = await supabaseAdmin.from('site_settings').select('key, value').in('key', ['shipping_charge', 'free_shipping_threshold'])
    const settingsMap = new Map((settings || []).map(s => [s.key, typeof s.value === 'string' ? parseFloat(s.value) : s.value]))
    const shippingCharge = subtotal >= (settingsMap.get('free_shipping_threshold') || 999) ? 0 : (settingsMap.get('shipping_charge') || 0)

    // COD surcharge
    let codCharge = 0
    if (payment_method === 'cod') {
      const { data: codSettings } = await supabaseAdmin.from('site_settings').select('key, value').in('key', ['cod_charge', 'cod_min_amount', 'cod_max_amount'])
      const codMap = new Map((codSettings || []).map(s => [s.key, typeof s.value === 'string' ? parseFloat(s.value) : s.value]))
      const codMin = codMap.get('cod_min_amount') ?? 0
      const codMax = codMap.get('cod_max_amount') ?? 5000
      const codChargeVal = codMap.get('cod_charge') ?? 0
      if (subtotal < codMin || subtotal > codMax) return NextResponse.json({ error: `COD not available for orders between ₹${codMin}–₹${codMax}.` }, { status: 400 })
      codCharge = codChargeVal
    }

    const total = Math.max(0, subtotal - discountAmount + shippingCharge + codCharge)

    // Get current user (optional)
    const authHeader = req.headers.get('authorization')
    let userId: string | null = null
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.slice(7)
      const { data: { user } } = await supabaseAdmin.auth.getUser(token)
      userId = user?.id || null
    }

    // Create order
    const orderNumber = 'COH-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + String(Math.floor(Math.random() * 9000) + 1000)
    const { data: order, error: orderErr } = await supabaseAdmin
      .from('orders')
      .insert({
        order_number: orderNumber,
        user_id: userId,
        customer_name: address.full_name || 'Guest',
        customer_email: address.email || '',
        customer_phone: address.phone || null,
        shipping_name: address.full_name,
        shipping_phone: address.phone,
        shipping_line1: address.line1,
        shipping_line2: address.line2 || null,
        shipping_city: address.city,
        shipping_district: address.district || null,
        shipping_state: address.state,
        shipping_pincode: address.pincode,
        shipping_country: address.country || 'India',
        billing_same_as_shipping: true,
        payment_method: payment_method as any,
        payment_status: payment_method === 'cod' ? 'cod' : 'pending',
        subtotal: Math.round(subtotal * 100) / 100,
        shipping_charge: Math.round(shippingCharge * 100) / 100,
        discount_amount: Math.round(discountAmount * 100) / 100,
        coupon_code: coupon_code || null,
        total: Math.round(total * 100) / 100,
        status: 'pending',
        notes: address.note || null,
        ip_address: req.headers.get('x-forwarded-for') || null,
        user_agent: req.headers.get('user-agent') || null,
      })
      .select()
      .single()

    if (orderErr || !order) return NextResponse.json({ error: orderErr?.message || 'Failed to create order.' }, { status: 500 })

    // Insert order items
    const { error: itemsErr } = await supabaseAdmin
      .from('order_items')
      .insert(orderItems.map(it => ({ ...it, order_id: order.id, line_total: Math.round(it.line_total * 100) / 100 })))

    if (itemsErr) return NextResponse.json({ error: 'Failed to save order items.' }, { status: 500 })

    // Decrement stock
    for (const item of items) {
      await supabaseAdmin.rpc('decrement_stock', { p_product_id: item.product_id, p_qty: item.qty })
    }

    // Increment coupon usage
    if (couponId) {
      await supabaseAdmin.from('coupons').update({ used_count: (await supabaseAdmin.from('coupons').select('used_count').eq('id', couponId).single()).data?.used_count + 1 || 1 }).eq('id', couponId)
    }

    // Razorpay order for online payments
    let razorpayOrder: { id: string; amount: number; currency: string } | null = null
    if (payment_method === 'online') {
      const razorpayKeyId = process.env.RAZORPAY_KEY_ID
      const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET
      if (!razorpayKeyId || !razorpayKeySecret) {
        return NextResponse.json({ error: 'Payment gateway not configured.' }, { status: 500 })
      }

      const auth = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString('base64')
      const res = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Math.round(total * 100), currency: 'INR', receipt: order.order_number, notes: { order_id: order.id } }),
      })
      const razor = await res.json()
      if (razor.error) return NextResponse.json({ error: razor.error.description }, { status: 500 })
      razorpayOrder = { id: razor.id, amount: razor.amount, currency: razor.currency }

      await supabaseAdmin.from('orders').update({ razorpay_order_id: razor.id }).eq('id', order.id)
    }

    return NextResponse.json({ ok: true, order: { id: order.id, order_number: order.order_number, total: order.total, payment_method }, razorpay: payment_method === 'online' ? { orderId: razorpayOrder!.id, amount: razorpayOrder!.amount, currency: razorpayOrder!.currency, keyId: process.env.RAZORPAY_KEY_ID } : null })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Server error.' }, { status: 500 })
  }
}
