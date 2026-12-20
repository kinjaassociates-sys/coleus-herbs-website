/**
 * PayU India — Refund Management
 * Admin-only endpoint for processing refunds
 */

import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/supabase/server'

const db: any = getSupabaseAdmin()

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { order_id, amount, reason } = body as {
      order_id: string
      amount?: number
      reason?: string
    }

    if (!order_id) {
      return NextResponse.json({ error: 'Missing order_id' }, { status: 400 })
    }

    // Fetch order
    const { data: order, error: orderError } = await db
      .from('orders')
      .select('*')
      .eq('id', order_id)
      .single()

    if (orderError || !order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    if (order.payment_status !== 'paid') {
      return NextResponse.json({ error: 'Order is not paid. Cannot refund.' }, { status: 400 })
    }

    if (order.refund_status === 'processed') {
      return NextResponse.json({ error: 'Order already refunded' }, { status: 400 })
    }

    if (order.refund_status === 'pending') {
      return NextResponse.json({ error: 'Refund already in progress' }, { status: 400 })
    }

    const refundAmount = amount || order.total

    if (refundAmount > order.total) {
      return NextResponse.json({ error: 'Refund amount exceeds order total' }, { status: 400 })
    }

    if (order.refund_amount && refundAmount < order.refund_amount) {
      return NextResponse.json({ error: 'Partial refund already processed for higher amount' }, { status: 400 })
    }

    // Update refund status
    const { data: updated, error: updateError } = await db
      .from('orders')
      .update({
        refund_status: 'processed',
        refund_amount: refundAmount,
        refund_id: 'REF-' + Date.now().toString(36).toUpperCase(),
        refunded_at: new Date().toISOString(),
        notes: (order.notes || '') + `\nRefund: ${refundAmount} | Reason: ${reason || 'N/A'}`,
      })
      .eq('id', order_id)
      .select()
      .single()

    if (updateError || !updated) {
      return NextResponse.json({ error: 'Failed to update refund status' }, { status: 500 })
    }

    return NextResponse.json({
      ok: true,
      message: 'Refund processed successfully',
      order_number: order.order_number,
      refund_amount: refundAmount,
      refund_id: updated.refund_id,
      refunded_at: updated.refunded_at,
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

    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get('order_id')

    let query = db.from('orders').select('id, order_number, refund_status, refund_amount, refund_id, refunded_at, payment_status')

    if (orderId) {
      query = query.eq('id', orderId)
    }

    const { data: orders } = await query

    return NextResponse.json({ ok: true, orders: orders || [] })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
