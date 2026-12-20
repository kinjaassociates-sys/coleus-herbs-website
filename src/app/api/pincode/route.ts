/**
 * India PIN Code Lookup API
 * Uses India Post PIN Code data via api.postalpincode.in
 * Caches results to prevent unnecessary requests
 */

import { NextResponse } from 'next/server'

const CACHE_TTL = 86400 // 24 hours
const cache = new Map<string, { data: any; timestamp: number }>()

function getCached(pincode: string) {
  const cached = cache.get(pincode)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data
  }
  return null
}

function setCache(pincode: string, data: any) {
  cache.set(pincode, { data, timestamp: Date.now() })
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const pincode = searchParams.get('pincode')

    if (!pincode || !/^\d{6}$/.test(pincode)) {
      return NextResponse.json({ error: 'Invalid PIN code. Please enter a 6-digit PIN code.' }, { status: 400 })
    }

    // Check cache first
    const cached = getCached(pincode)
    if (cached) {
      return NextResponse.json({ ok: true, data: cached, cached: true })
    }

    // Fetch from India Post API
    const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`, {
      headers: { 'Accept': 'application/json' },
      next: { revalidate: 86400 },
    })

    if (!response.ok) {
      return NextResponse.json({ error: 'PIN code lookup service unavailable. Please enter address manually.' }, { status: 503 })
    }

    const data = await response.json()

    if (!data || !Array.isArray(data) || data[0].Status !== 'Success') {
      return NextResponse.json({ error: 'PIN code not found. Please check and try again.', notFound: true }, { status: 404 })
    }

    const postOffices = data[0].PostOffice || []
    if (postOffices.length === 0) {
      return NextResponse.json({ error: 'No post offices found for this PIN code.', notFound: true }, { status: 404 })
    }

    // Extract unique values
    const cities = [...new Set(postOffices.map((po: any) => po.Division).filter(Boolean))]
    const districts = [...new Set(postOffices.map((po: any) => po.District).filter(Boolean))]
    const states = [...new Set(postOffices.map((po: any) => po.State).filter(Boolean))]
    const localities = postOffices.map((po: any) => ({
      name: po.Name,
      branchType: po.BranchType,
      deliveryStatus: po.DeliveryStatus,
    }))

    const result = {
      pincode,
      city: cities[0] || '',
      district: districts[0] || '',
      state: states[0] || '',
      country: 'India',
      localities,
      allCities: cities,
      allDistricts: districts,
      allStates: states,
    }

    // Cache the result
    setCache(pincode, result)

    return NextResponse.json({ ok: true, data: result, cached: false })
  } catch (err: any) {
    return NextResponse.json({ error: 'Network error. Please enter address manually.', details: err.message }, { status: 500 })
  }
}
