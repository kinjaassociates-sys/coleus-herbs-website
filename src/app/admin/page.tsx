import AdminGuard from '@/components/admin/AdminGuard'
import AdminDashboardClient from '@/components/admin/AdminDashboardClient'

export default function AdminDashboardPage() {
  return (
    <AdminGuard>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-8">Admin Dashboard</h1>
        <AdminDashboardClient />
      </div>
    </AdminGuard>
  )
}
