/**
 * PayU India — Server-to-server transaction verification
 * Docs: https://developer.payu.in/docs/server-to-server-verification/
 */

import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/supabase/server'
import crypto from 'crypto'

const db: any = getSupabaseAdmin()

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { order_id, txnid, amount, status } = body as {
      order_id: string
      txnid?: string
      amount?: string
      status?: string
    }

    if (!order_id) {
      return NextResponse.json({ error: 'Missing order_id' }, { status: 400 })
    }

    // Fetch order from database
    const { data: order, error: orderError } = await db
      .from('orders')
      .select('*')
      .eq('id', order_id)
      .single()

    if (orderError || !order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // Check for duplicate processing
    if (order.payment_status === 'paid') {
      return NextResponse.json({
        ok: true,
        order_number: order.order_number,
        status: order.payment_status,
        message: 'Already processed',
        duplicate: true,
      })
    }

    const payuKey = process.env.PAYU_MERCHANT_KEY || process.env.PAYU_KEY
    const payuSalt = process.env.PAYU_MERCHANT_SALT || process.env.PAYU_SALT
    const payuMode = process.env.PAYU_MODE || 'sandbox'
    const verifyUrl = payuMode === 'production'
      ? 'https://secure.payu.in/merchant/postservice?form=2'
      : 'https://sandbox.payu.in/merchant/postservice?form=2'

    if (!payuKey || !payuSalt) {
      return NextResponse.json({ error: 'PayU not configured' }, { status: 500 })
    }

    // Server-to-server verification
    const verifyPayload = new URLSearchParams({
      key: payuKey,
      command: 'verify_payment',
      var1: txnid || order.id,
      hash: crypto.createHash('sha512').update(`${payuKey}|verify_payment|${txnid || order.id}|||||||||||${payuSalt}`).digest('hex'),
    })

    const verifyRes = await fetch(verifyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: verifyPayload.toString(),
    })

    const verifyText = await verifyRes.text()
    let verifyData: any = {}
    try {
      verifyData = JSON.parse(verifyText)
    } catch {
      const params = new URLSearchParams(verifyText)
      verifyData = Object.fromEntries(params)
    }

    const paymentStatus = verifyData.status || status || order.payment_status
    const isPaid = paymentStatus === 'success' || paymentStatus === 'captured'

    // Validate amount if provided
    if (amount && verifyData.amount && Number(amount) !== Number(verifyData.amount)) {
      return NextResponse.json({
        error: 'Amount mismatch',
        expected: order.total,
        received: verifyData.amount,
      }, { status: 400 })
    }

    // Update order if paid
    if (isPaid && order.payment_status !== 'paid') {
      const updates: any = {
        payment_status: 'paid',
        payu_transaction_id: txnid || verifyData.txnid,
        payu_payment_id: verifyData.mihpayid || txnid,
        payu_status: 'success',
        payu_response: verifyData,
        status: 'confirmed',
      }

      const { data: updated } = await db.from('orders').update(updates).eq('id', order_id).select().single()

      return NextResponse.json({
        ok: true,
        order_number: order.order_number,
        status: 'paid',
        transaction_id: txnid,
        order: updated,
      })
    }

    // If failed
    if (!isPaid) {
      await db.from('orders').update({
        payment_status: 'failed',
        payu_status: paymentStatus,
        payu_response: verifyData,
      }).eq('id', order_id)
    }

    return NextResponse.json({
      ok: true,
      order_number: order.order_number,
      status: paymentStatus,
      data: verifyData,
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 })
  }
}
