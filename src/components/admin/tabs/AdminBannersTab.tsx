'use client'

import { useEffect, useState } from 'react'
import { useSupabase } from '@/components/SupabaseProvider'

export default function AdminBannersTab() {
  const supabase = useSupabase()
  const db = supabase as any
  const [banners, setBanners] = useState<any[]>([])
  const [form, setForm] = useState({ title: '', subtitle: '', image: '', link: '', link_text: '', active: true, sort_order: 0 })
  const [editing, setEditing] = useState<any | null>(null)

  async function load() {
    const { data } = await db.from('hero_banners').select('*').order('sort_order')
    setBanners(data || [])
  }
  useEffect(() => { load() }, [])

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (editing) await db.from('hero_banners').update(form).eq('id', editing.id)
    else await db.from('hero_banners').insert(form)
    setEditing(null)
    setForm({ title: '', subtitle: '', image: '', link: '', link_text: '', active: true, sort_order: 0 })
    load()
  }

  return (
    <div className="space-y-4">
      <form onSubmit={save} className="bg-white border border-gray-100 rounded-2xl p-5 grid grid-cols-2 gap-3">
        <input required placeholder="Title" className="px-3 py-2 border rounded-lg text-sm" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Subtitle" className="px-3 py-2 border rounded-lg text-sm" value={form.subtitle} onChange={e => setForm({ ...form, subtitle: e.target.value })} />
        <input required placeholder="Image path" className="px-3 py-2 border rounded-lg text-sm" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
        <input placeholder="Link URL" className="px-3 py-2 border rounded-lg text-sm" value={form.link} onChange={e => setForm({ ...form, link: e.target.value })} />
        <input placeholder="Button text" className="px-3 py-2 border rounded-lg text-sm" value={form.link_text} onChange={e => setForm({ ...form, link_text: e.target.value })} />
        <input type="number" placeholder="Sort order" className="px-3 py-2 border rounded-lg text-sm" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: parseInt(e.target.value) })} />
        <div className="col-span-full flex gap-2">
          <button type="submit" className="px-5 py-2 bg-gray-900 text-white rounded-full text-sm font-semibold">{editing ? 'Update' : 'Add'} Banner</button>
          {editing && <button type="button" onClick={() => { setEditing(null); setForm({ title: '', subtitle: '', image: '', link: '', link_text: '', active: true, sort_order: 0 }) }} className="px-5 py-2 border rounded-full text-sm">Cancel</button>}
        </div>
      </form>
      <div className="grid md:grid-cols-2 gap-3">
        {banners.map(b => (
          <div key={b.id} className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-3">
            <div className="flex-1">
              <p className="font-medium text-sm">{b.title}</p>
              <p className="text-xs text-gray-500">{b.subtitle} · Sort: {b.sort_order} · {b.active ? 'Active' : 'Inactive'}</p>
            </div>
            <button onClick={() => { setEditing(b); setForm(b) }} className="text-xs underline">Edit</button>
            <button onClick={async () => { await db.from('hero_banners').update({ active: !b.active }).eq('id', b.id); load() }} className="text-xs text-red-500">{b.active ? 'Disable' : 'Enable'}</button>
          </div>
        ))}
      </div>
    </div>
  )
}
