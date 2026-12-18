'use client'

import { useEffect, useState } from 'react'
import { useSupabase } from '@/components/SupabaseProvider'

const DEFAULTS: Record<string, string> = {
  cod_enabled: 'false',
  cod_min_amount: '0',
  cod_max_amount: '5000',
  cod_charge: '0',
  cod_pincode_whitelist: '[]',
  free_shipping_threshold: '999',
  shipping_charge: '0',
  gstin: '',
  company_name: 'COLEUS HERBS PRIVATE LIMITED',
  company_address: '#8, 10th Cross, Kanaka Nagar, Post - RT Nagar, Bangalore-560032',
}

export default function AdminSettingsTab() {
  const supabase = useSupabase()
  const db = supabase as any
  const [settings, setSettings] = useState<Record<string, string>>({ ...DEFAULTS })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    ;(async () => {
      const { data } = await db.from('site_settings').select('key, value')
      const map: Record<string, string> = { ...DEFAULTS }
      ;(data || []).forEach((s: any) => { map[s.key] = typeof s.value === 'string' ? s.value : JSON.stringify(s.value) })
      setSettings(map)
    })()
  }, [])

  async function update(key: string, value: string) {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  async function save() {
    const updates = Object.entries(settings).map(([key, value]) => db.from('site_settings').upsert({ key, value }))
    await Promise.all(updates)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-4 max-w-2xl">
      {Object.entries(DEFAULTS).map(([key, defaultVal]) => (
        <div key={key}>
          <label className="block text-xs font-semibold text-gray-500 mb-1">{key}</label>
          <input value={settings[key] || ''} onChange={e => update(key, e.target.value)} className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm" />
        </div>
      ))}
      <button onClick={save} className="px-6 py-3 bg-gray-900 text-white rounded-full font-semibold text-sm">Save Settings</button>
      {saved && <p className="text-sm text-green-600">Saved.</p>}
    </div>
  )
}
