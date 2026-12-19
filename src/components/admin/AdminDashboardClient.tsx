'use client'

import { useEffect, useState } from 'react'
import AdminOrdersTab from './tabs/AdminOrdersTab'
import AdminProductsTab from './tabs/AdminProductsTab'
import AdminCustomersTab from './tabs/AdminCustomersTab'
import AdminSettingsTab from './tabs/AdminSettingsTab'
import AdminBannersTab from './tabs/AdminBannersTab'
import AdminDashboardTab from './tabs/AdminDashboardTab'

type Tab = 'dashboard' | 'orders' | 'products' | 'customers' | 'settings' | 'banners'

export default function AdminDashboardClient() {
  const [tab, setTab] = useState<Tab>('dashboard')

  const tabs: { key: Tab; label: string }[] = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'orders', label: 'Orders' },
    { key: 'products', label: 'Products' },
    { key: 'customers', label: 'Customers' },
    { key: 'settings', label: 'Settings' },
    { key: 'banners', label: 'Banners' },
  ]

  return (
    <div>
      <nav className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 pb-2">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${tab === t.key ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>{t.label}</button>
        ))}
      </nav>
      {tab === 'dashboard' && <AdminDashboardTab />}
      {tab === 'orders' && <AdminOrdersTab />}
      {tab === 'products' && <AdminProductsTab />}
      {tab === 'customers' && <AdminCustomersTab />}
      {tab === 'settings' && <AdminSettingsTab />}
      {tab === 'banners' && <AdminBannersTab />}
    </div>
  )
}
