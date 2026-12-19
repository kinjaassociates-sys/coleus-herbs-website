/**
 * PayU callback handler
 * Verifies hash and updates order status
 */

import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/supabase/server'
import crypto from 'crypto'

const db = getSupabaseAdmin()

function verifyPayUHash(key: string, txnid: string, amount: string, status: string, firstname: string, email: string, salt: string, postedHash: string): boolean {
  const hashString = `${key}|${status}|||||||||||${salt}`
  const expectedHash = crypto.createHash('sha512').update(hashString).digest('hex')
  return expectedHash === postedHash
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const orderId = searchParams.get('order_id')
    const txnid = searchParams.get('txnid')
    const amount = searchParams.get('amount')
    const firstname = searchParams.get('firstname')
    const email = searchParams.get('email')
    const hash = searchParams.get('hash')

    const payuKey = process.env.PAYU_KEY
    const payuSalt = process.env.PAYU_SALT

    if (!payuKey || !payuSalt) {
      return NextResponse.redirect(new URL('/order-failed?reason=payment_not_configured', request.url))
    }

    const isValid = verifyPayUHash(payuKey, txnid || orderId || '', amount || '0', status || '', firstname || '', email || '', payuSalt, hash || '')

    if (!isValid) {
      return NextResponse.redirect(new URL('/order-failed?reason=invalid_hash', request.url))
    }

    if (status === 'success') {
      await db.from('orders').update({
        payment_status: 'paid',
        razorpay_payment_id: txnid,
        status: 'confirmed',
      }).eq('id', orderId || '')

      return NextResponse.redirect(new URL(`/order/${orderId}?status=success`, request.url))
    } else {
      await db.from('orders').update({
        payment_status: 'failed',
      }).eq('id', orderId || '')

      return NextResponse.redirect(new URL(`/order/${orderId}?status=failed`, request.url))
    }
  } catch (err: any) {
    return NextResponse.redirect(new URL('/order-failed?reason=server_error', request.url))
  }
}
