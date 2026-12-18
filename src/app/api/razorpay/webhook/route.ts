/**
 * POST /api/razorpay/webhook
 * Verifies Razorpay webhook signature and updates order/payment status.
 */
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/supabase/server'
import crypto from 'crypto'

export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET
  if (!secret) return NextResponse.json({ error: 'Webhook secret not configured.' }, { status: 500 })

  const body = await req.text()
  const signature = req.headers.get('x-razorpay-signature') || ''

  const expected = crypto.createHmac('sha256', secret).update(body).digest('hex')
  if (expected !== signature) {
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 401 })
  }

  const event = JSON.parse(body)
  const { event: eventType, payload } = event

  if (eventType === 'payment.captured') {
    const payment = payload.payment.entity
    const orderId = payment.order_id
    const { data: order } = await supabaseAdmin.from('orders').select('id').eq('razorpay_order_id', orderId).single()
    if (order) {
      await supabaseAdmin.from('orders').update({
        payment_status: 'paid',
        razorpay_payment_id: payment.id,
        razorpay_signature: signature,
        status: 'confirmed',
      }).eq('id', order.id)
    }
  } else if (eventType === 'payment.failed') {
    const payment = payload.payment.entity
    const { data: order } = await supabaseAdmin.from('orders').select('id').eq('razorpay_order_id', payment.order_id).single()
    if (order) {
      await supabaseAdmin.from('orders').update({ payment_status: 'failed' }).eq('id', order.id)
    }
  }

  return NextResponse.json({ received: true })
}
