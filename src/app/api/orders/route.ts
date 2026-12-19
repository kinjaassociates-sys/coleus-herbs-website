import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/supabase/server'

const db = getSupabaseAdmin()

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customer, items, subtotal, shipping, total, address, payment_method = 'enquiry' } = body || {}

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ ok: false, error: 'Cart is empty.' }, { status: 400 })
    }

    const authHeader = request.headers.get('authorization')
    let userId: string | null = null
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.slice(7)
      const { data: { user } } = await db.auth.getUser(token)
      userId = user?.id || null
    }

    const orderNumber = 'COH-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase()

    const { data: order, error: orderError } = await db.from('orders').insert({
      order_number: orderNumber,
      user_id: userId,
      customer_name: customer?.name || 'Guest',
      customer_email: customer?.email || '',
      customer_phone: customer?.phone || '',
      shipping_name: address?.full_name || customer?.name || 'Guest',
      shipping_phone: address?.phone || customer?.phone || '',
      shipping_line1: address?.line1 || customer?.address || '',
      shipping_line2: address?.line2 || null,
      shipping_city: address?.city || '',
      shipping_district: address?.district || null,
      shipping_state: address?.state || '',
      shipping_pincode: address?.pincode || customer?.pincode || '',
      shipping_country: address?.country || 'India',
      payment_method: payment_method || 'enquiry',
      payment_status: payment_method === 'cod' ? 'pending' : 'pending',
      status: 'pending',
      subtotal: Number(subtotal || 0),
      shipping_charge: Number(shipping || 0),
      discount_amount: 0,
      total: Number(total || 0),
      notes: customer?.note || null,
      ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null,
      user_agent: request.headers.get('user-agent') || null,
    }).select().single()

    if (orderError || !order) {
      return NextResponse.json({ ok: false, error: orderError?.message || 'Failed to create order.' }, { status: 500 })
    }

    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      product_id: item.product_id ? Number(item.product_id) : null,
      product_name: item.name || 'Unknown',
      product_slug: item.slug || item.id || null,
      product_image: item.image || null,
      size: item.size || null,
      unit_price: Number(item.price || 0),
      mrp: item.mrp || null,
      qty: Number(item.qty || 1),
      line_total: Number((item.price || 0) * (item.qty || 1)),
    }))

    const { error: itemsError } = await db.from('order_items').insert(orderItems)
    if (itemsError) {
      return NextResponse.json({ ok: false, error: 'Failed to save order items.' }, { status: 500 })
    }

    return NextResponse.json({ ok: true, orderId: order.id, order_number: order.order_number, message: 'Order placed successfully.' })
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message || 'Server error' }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
    }
    const token = authHeader.slice(7)
    const { data: { user } } = await db.auth.getUser(token)
    if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })

    const { data: orders } = await db.from('orders').select('*, order_items(*)').eq('user_id', user.id).order('created_at', { ascending: false })

    return NextResponse.json({ ok: true, orders: orders || [] })
  } catch {
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 })
  }
}
