import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/supabase/server'

const db: any = getSupabaseAdmin()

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

    const productIds = items.map((i: any) => i.product_id)
    const productsResult = await db.from('products').select('id, name, slug, image, size, price, mrp, active').in('id', productIds)
    const products = (productsResult as any).data as any[] | null
    if (!products) return NextResponse.json({ error: 'Failed to load products.' }, { status: 500 })

    const productMap = new Map(products.map((p) => [p.id, p]))
    for (const item of items) {
      const p = productMap.get(item.product_id)
      if (!p) return NextResponse.json({ error: `Product ${item.product_id} not found.` }, { status: 404 })
      if (!p.active) return NextResponse.json({ error: `${p.name} is unavailable.` }, { status: 400 })
    }

    const inventoryResult = await db.from('inventory').select('product_id, stock').in('product_id', productIds)
    const inventory = (inventoryResult as any).data as any[] | null
    if ((inventoryResult as any).error) return NextResponse.json({ error: 'Failed to check inventory.' }, { status: 500 })

    const stockMap = new Map((inventory || []).map((i) => [i.product_id, i.stock]))
    for (const item of items) {
      const stock = stockMap.get(item.product_id) ?? 0
      if (stock < item.qty) {
        const p = productMap.get(item.product_id)!
        return NextResponse.json({ error: `Only ${stock} left of ${p.name}.` }, { status: 400 })
      }
    }

    let subtotal = 0
    const orderItems = items.map((item: any) => {
      const p = productMap.get(item.product_id)!
      const lineTotal = p.price * item.qty
      subtotal += lineTotal
      return { product_id: p.id, product_name: p.name, product_slug: p.slug, product_image: p.image, size: p.size, unit_price: p.price, mrp: p.mrp, qty: item.qty, line_total: lineTotal }
    })

    let discountAmount = 0
    let couponId: number | null = null
    if (coupon_code) {
      const couponResult = await db.from('coupons').select('*').eq('code', coupon_code.toUpperCase()).eq('active', true).single()
      const coupon = (couponResult as any).data as any
      if (!(couponResult as any).error && coupon) {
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

    const settingsResult = await db.from('site_settings').select('key, value').in('key', ['shipping_charge', 'free_shipping_threshold'])
    const settings = (settingsResult as any).data as any[] | null
    const settingsMap = new Map((settings || []).map((s: any) => [s.key, typeof s.value === 'string' ? parseFloat(s.value) : s.value]))
    const shippingCharge = subtotal >= (settingsMap.get('free_shipping_threshold') || 999) ? 0 : (settingsMap.get('shipping_charge') || 0)

    let codCharge = 0
    if (payment_method === 'cod') {
      const codResult = await db.from('site_settings').select('key, value').in('key', ['cod_charge', 'cod_min_amount', 'cod_max_amount'])
      const codSettings = (codResult as any).data as any[] | null
      const codMap = new Map((codSettings || []).map((s: any) => [s.key, typeof s.value === 'string' ? parseFloat(s.value) : s.value]))
      const codMin = codMap.get('cod_min_amount') ?? 0
      const codMax = codMap.get('cod_max_amount') ?? 5000
      const codChargeVal = codMap.get('cod_charge') ?? 0
      if (subtotal < codMin || subtotal > codMax) return NextResponse.json({ error: `COD not available for orders between ₹${codMin}–₹${codMax}.` }, { status: 400 })
      codCharge = codChargeVal
    }

    const total = Math.max(0, subtotal - discountAmount + shippingCharge + codCharge)

    const authHeader = req.headers.get('authorization')
    let userId: string | null = null
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.slice(7)
      const userResult = await db.auth.getUser(token)
      userId = (userResult as any).data?.user?.id || null
    }

    const orderNumber = 'ORD-' + Date.now().toString(36).toUpperCase()
    const orderResult = await db.from('orders').insert({
      user_id: userId,
      customer_name: (address as any).full_name || 'Guest',
      customer_email: (address as any).email || '',
      customer_phone: (address as any).phone || '',
      shipping_name: (address as any).full_name || '',
      shipping_phone: (address as any).phone || '',
      shipping_line1: (address as any).line1 || '',
      shipping_line2: (address as any).line2 || null,
      shipping_city: (address as any).city || '',
      shipping_district: (address as any).district || null,
      shipping_state: (address as any).state || '',
      shipping_pincode: (address as any).pincode || '',
      shipping_country: (address as any).country || 'India',
      billing_same_as_shipping: true,
      payment_method,
      payment_status: payment_method === 'cod' ? 'pending' : 'unpaid',
      status: 'pending',
      order_number: orderNumber,
      subtotal,
      discount_amount: discountAmount,
      shipping_charge: shippingCharge,
      cod_charge: codCharge,
      total,
      coupon_id: couponId,
      coupon_code: coupon_code || null,
    }).select().single()
    const order = (orderResult as any).data
    if ((orderResult as any).error || !order) return NextResponse.json({ error: 'Failed to create order.' }, { status: 500 })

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

    if (couponId) {
      const currentCount = (await db.from('coupons').select('used_count').eq('id', couponId).single()).data?.used_count || 0
      await db.from('coupons').update({ used_count: currentCount + 1 }).eq('id', couponId)
    }

    let razorpayOrder: any = null
    if (payment_method === 'online') {
      const keyId = process.env.RAZORPAY_KEY_ID
      const keySecret = process.env.RAZORPAY_KEY_SECRET
      if (!keyId || !keySecret) {
        return NextResponse.json({ error: 'Razorpay is not configured.' }, { status: 500 })
      }
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64')
      const razorRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: { 'Authorization': `Basic ${auth}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Math.round(total * 100), currency: 'INR', receipt: order.id.toString(), payment_capture: 1 }),
      })
      const razorData = await razorRes.json()
      if (!razorRes.ok) return NextResponse.json({ error: razorData.error?.description || 'Razorpay error.' }, { status: 400 })
      razorpayOrder = razorData
      await db.from('orders').update({ razorpay_order_id: razorData.id }).eq('id', order.id)
    }

    return NextResponse.json({ order, razorpayOrder })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 })
  }
}
