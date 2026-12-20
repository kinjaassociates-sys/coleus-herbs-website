'use client'

import { useEffect, useState, useCallback } from 'react'

type Locality = { name: string; branchType: string; deliveryStatus: string }

interface PincodeData {
  pincode: string
  city: string
  district: string
  state: string
  country: string
  localities: Locality[]
  allCities: string[]
  allDistricts: string[]
  allStates: string[]
}

interface AddressFormData {
  full_name: string
  phone: string
  line1: string
  line2: string
  city: string
  district: string
  state: string
  pincode: string
  country: string
  locality: string
}

interface PincodeInputProps {
  value: string
  onChange: (data: Partial<AddressFormData>) => void
  onError?: (error: string | null) => void
  disabled?: boolean
}

export default function PincodeInput({ value, onChange, onError, disabled }: PincodeInputProps) {
  const [pincode, setPincode] = useState(value)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [pincodeData, setPincodeData] = useState<PincodeData | null>(null)
  const [selectedLocality, setSelectedLocality] = useState('')

  useEffect(() => {
    setPincode(value)
  }, [value])

  const lookupPincode = useCallback(async (pin: string) => {
    if (!/^\d{6}$/.test(pin)) {
      setError(null)
      setSuccess(false)
      setPincodeData(null)
      onChange({ pincode: pin })
      return
    }

    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const res = await fetch(`/api/pincode?pincode=${pin}`)
      const json = await res.json()

      if (!res.ok) {
        setError(json.error || 'Failed to lookup PIN code')
        setPincodeData(null)
        onChange({ pincode: pin })
        onError?.(json.error)
        return
      }

      if (json.notFound) {
        setError(json.error || 'PIN code not found')
        setPincodeData(null)
        onChange({ pincode: pin })
        onError?.(json.error)
        return
      }

      const data = json.data as PincodeData
      setPincodeData(data)
      setSuccess(true)
      setError(null)
      setSelectedLocality('')

      onChange({
        pincode: data.pincode,
        city: data.city,
        district: data.district,
        state: data.state,
        country: data.country,
        locality: '',
      })

      onError?.(null)
    } catch (err) {
      setError('Network error. Please enter address manually.')
      setPincodeData(null)
      onError?.('Network error. Please enter address manually.')
    } finally {
      setLoading(false)
    }
  }, [onChange, onError])

  // Debounced lookup
  useEffect(() => {
    if (!/^\d{6}$/.test(pincode)) {
      setError(null)
      setSuccess(false)
      return
    }

    const timer = setTimeout(() => {
      lookupPincode(pincode)
    }, 500)

    return () => clearTimeout(timer)
  }, [pincode, lookupPincode])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value.replace(/\D/g, '').slice(0, 6)
    setPincode(val)
    onChange({ pincode: val })
  }

  function handleLocalityChange(locality: string) {
    setSelectedLocality(locality)
    onChange({ locality, line1: locality })
  }

  return (
    <div className="space-y-2">
      <div className="relative">
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          pattern="[0-9]{6}"
          autoComplete="postal-code"
          value={pincode}
          onChange={handleChange}
          placeholder="Enter 6-digit PIN code"
          disabled={disabled || loading}
          className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${
            error ? 'border-red-300' : success ? 'border-green-300' : 'border-gray-200'
          }`}
        />
        {loading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-gray-300 border-t-teal-700 rounded-full animate-spin" />
          </div>
        )}
        {success && !loading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600 text-sm">✓</div>
        )}
      </div>

      {error && (
        <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          <span>⚠️</span>
          <div>
            <p className="font-medium">Invalid PIN Code</p>
            <p className="text-xs mt-0.5">{error}</p>
            <p className="text-xs mt-1 text-gray-600">Please enter your address manually below.</p>
          </div>
        </div>
      )}

      {success && pincodeData && pincodeData.localities.length > 0 && (
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-gray-500">Locality / Post Office</label>
          <select
            value={selectedLocality}
            onChange={(e) => handleLocalityChange(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40"
          >
            <option value="">Select locality (optional)</option>
            {pincodeData.localities.map((loc, i) => (
              <option key={i} value={loc.name}>
                {loc.name} {loc.branchType ? `(${loc.branchType})` : ''}
              </option>
            ))}
          </select>
        </div>
      )}

      {success && pincodeData && (
        <div className="text-xs text-gray-500 bg-green-50 border border-green-100 rounded-xl px-4 py-2">
          ✓ Verified: {pincodeData.city}, {pincodeData.district}, {pincodeData.state}
        </div>
      )}
    </div>
  )
}
