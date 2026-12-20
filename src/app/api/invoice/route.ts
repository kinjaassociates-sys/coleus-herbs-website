/**
 * GST Invoice Generator
 * Generates downloadable invoice PDF data for orders
 */

import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/supabase/server'

const db: any = getSupabaseAdmin()

// GST rates by product category (configurable via site_settings)
const DEFAULT_GST_RATES: Record<string, number> = {
  'Hair Care': 18,
  'Skin Care': 18,
  'Herbal': 12,
  'Food': 5,
  'default': 18,
}

async function getGSTRates() {
  try {
    const { data } = await db.from('site_settings').select('value').in('key', ['gst_rates', 'company_gstin', 'company_name', 'company_address'])
    const settings: any = {}
    for (const s of (data || [])) {
      if (s.key === 'gst_rates' && typeof s.value === 'object') {
        Object.assign(settings.gst_rates, s.value)
      } else if (typeof s.value === 'string') {
        settings[s.key] = s.value
      }
    }
    return settings
  } catch {
    return {}
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get('order_id')

    if (!orderId) {
      return NextResponse.json({ error: 'Missing order_id' }, { status: 400 })
    }

    const { data: order, error: orderError } = await db
      .from('orders')
      .select('*, order_items(*)')
      .eq('id', orderId)
      .single()

    if (orderError || !order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    const settings = await getGSTRates()
    const companyName = settings.company_name || process.env.NEXT_PUBLIC_COMPANY_NAME || 'COLEUS HERBS PRIVATE LIMITED'
    const companyGstin = settings.company_gstin || ''

    const gstRates = { ...DEFAULT_GST_RATES, ...(settings.gst_rates || {}) }
    const items = (order.order_items || []).map((item: any) => {
      const category = 'default'
      const gstRate = gstRates[category] || gstRates.default || 18
      const unitPrice = Number(item.unit_price || 0)
      const qty = Number(item.qty || 1)
      const lineTotal = Number(item.line_total || unitPrice * qty)
      const taxableValue = lineTotal / (1 + gstRate / 100)
      const cgst = taxableValue * gstRate / 200
      const sgst = taxableValue * gstRate / 200
      const igst = 0 // intra-state supply

      return {
        ...item,
        gst_rate: gstRate,
        unit_price_excl_gst: taxableValue / qty,
        taxable_value: taxableValue,
        cgst: cgst,
        sgst: sgst,
        igst: igst,
        total_gst: cgst + sgst + igst,
      }
    })

    const totalTaxable = items.reduce((sum: number, i: any) => sum + i.taxable_value, 0)
    const totalCgst = items.reduce((sum: number, i: any) => sum + i.cgst, 0)
    const totalSgst = items.reduce((sum: number, i: any) => sum + i.sgst, 0)
    const totalIgst = items.reduce((sum: number, i: any) => sum + i.igst, 0)
    const totalGst = items.reduce((sum: number, i: any) => sum + i.total_gst, 0)
    const grandTotal = Number(order.total || 0)

    const invoice = {
      invoice_number: order.invoice_number || `INV-${order.order_number}`,
      invoice_date: new Date(order.created_at).toISOString().split('T')[0],
      order_number: order.order_number,
      order_date: new Date(order.created_at).toISOString().split('T')[0],

      seller: {
        name: companyName,
        gstin: companyGstin,
        address: '#8, 10th Cross, Kanaka Nagar, Post - RT Nagar, Bengaluru - 560032, Karnataka, India',
        phone: '+91-XXXXXXXXXX',
        email: process.env.NEXT_PUBLIC_EMAIL || 'info@coleusherbs.com',
      },

      customer: {
        name: order.customer_name,
        email: order.customer_email,
        phone: order.customer_phone,
        shipping_address: `${order.shipping_line1}, ${order.shipping_city}, ${order.shipping_state} - ${order.shipping_pincode}, ${order.shipping_country}`,
        gstin: '',
      },

      items,
      summary: {
        total_taxable_value: totalTaxable,
        total_cgst: totalCgst,
        total_sgst: totalSgst,
        total_igst: totalIgst,
        total_gst: totalGst,
        grand_total: grandTotal,
        amount_in_words: numberToWords(grandTotal),
      },

      payment: {
        method: order.payment_method,
        status: order.payment_status,
        transaction_id: order.payu_transaction_id || order.razorpay_payment_id,
      },

      status: order.status,
    }

    return NextResponse.json({ ok: true, invoice })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 })
  }
}

function numberToWords(num: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']

  const convert = (n: number): string => {
    if (n < 20) return ones[n]
    if (n < 100) return tens[Math.floor(n / 10)] + ' ' + ones[n % 10]
    if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred ' + convert(n % 100)
    if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand ' + convert(n % 1000)
    if (n < 10000000) return convert(Math.floor(n / 100000)) + ' Lakh ' + convert(n % 100000)
    return convert(Math.floor(n / 10000000)) + ' Crore ' + convert(n % 10000000)
  }

  const rounded = Math.round(num * 100) / 100
  const rupees = Math.floor(rounded)
  const paise = Math.round((rounded - rupees) * 100)

  let words = 'Rupees ' + convert(rupees)
  if (paise > 0) {
    words += ' and ' + convert(paise) + ' Paise'
  }
  words += ' Only'
  return words.trim()
}
