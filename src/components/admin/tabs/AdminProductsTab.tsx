'use client'

import { useEffect, useState } from 'react'
import { useSupabase } from '@/components/SupabaseProvider'

export default function AdminProductsTab() {
  const supabase = useSupabase()
  const db = supabase as any
  const [products, setProducts] = useState<any[]>([])
  const [editing, setEditing] = useState<any | null>(null)
  const [form, setForm] = useState({ name: '', slug: '', category: '', description: '', price: '', mrp: '', image: '', size: '', active: true })
  const [loading, setLoading] = useState(true)

  async function load() {
    const { data } = await db.from('products').select('*').order('id')
    setProducts(data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  function openNew() {
    setEditing(null)
    setForm({ name: '', slug: '', category: '', description: '', price: '', mrp: '', image: '', size: '', active: true })
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    const payload = { ...form, price: parseFloat(form.price), mrp: parseFloat(form.mrp) }
    if (editing) await db.from('products').update(payload).eq('id', editing.id)
    else await db.from('products').insert(payload)
    await load()
    setEditing(null)
    openNew()
  }

  if (loading) return <p className="text-gray-500">Loading…</p>

  return (
    <div className="space-y-4">
      <form onSubmit={save} className="bg-white border border-gray-100 rounded-2xl p-5 grid grid-cols-2 md:grid-cols-4 gap-3">
        <input required placeholder="Name" className="px-3 py-2 border rounded-lg text-sm" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input required placeholder="Slug" className="px-3 py-2 border rounded-lg text-sm" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
        <input required placeholder="Category" className="px-3 py-2 border rounded-lg text-sm" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
        <input required placeholder="Size" className="px-3 py-2 border rounded-lg text-sm" value={form.size} onChange={e => setForm({ ...form, size: e.target.value })} />
        <input required type="number" step="0.01" placeholder="Price" className="px-3 py-2 border rounded-lg text-sm" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <input required type="number" step="0.01" placeholder="MRP" className="px-3 py-2 border rounded-lg text-sm" value={form.mrp} onChange={e => setForm({ ...form, mrp: e.target.value })} />
        <input required placeholder="Image path" className="px-3 py-2 border rounded-lg text-sm" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
        <input placeholder="Description" className="px-3 py-2 border rounded-lg text-sm" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <div className="col-span-full flex gap-2">
          <button type="submit" className="px-5 py-2 bg-gray-900 text-white rounded-full text-sm font-semibold">{editing ? 'Update' : 'Add'} Product</button>
          {editing && <button type="button" onClick={openNew} className="px-5 py-2 border rounded-full text-sm">Cancel</button>}
        </div>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50"><th className="px-4 py-2">ID</th><th className="px-4 py-2">Name</th><th className="px-4 py-2">Price</th><th className="px-4 py-2">MRP</th><th className="px-4 py-2">Active</th><th className="px-4 py-2">Actions</th></tr></thead>
          <tbody>{products.map(p => (<tr key={p.id} className="border-t border-gray-50">
            <td className="px-4 py-2">{p.id}</td>
            <td className="px-4 py-2">{p.name}</td>
            <td className="px-4 py-2">₹{p.price}</td>
            <td className="px-4 py-2">₹{p.mrp}</td>
            <td className="px-4 py-2">{p.active ? 'Yes' : 'No'}</td>
            <td className="px-4 py-2 flex gap-2">
              <button onClick={() => { setEditing(p); setForm({ name: p.name, slug: p.slug, category: p.category, description: p.description || '', price: String(p.price), mrp: String(p.mrp), image: p.image, size: p.size, active: p.active }) }} className="text-xs underline">Edit</button>
              <button onClick={async () => { await db.from('products').update({ active: !p.active }).eq('id', p.id); load() }} className="text-xs text-red-500">{p.active ? 'Disable' : 'Enable'}</button>
            </td>
          </tr>))}</tbody>
        </table>
      </div>
    </div>
  )
}
