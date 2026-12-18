'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { v16Products, getFeaturedOrder } from '@/lib/v16-products'
import V16ProductCard from './V16ProductCard'

type Sort = 'default' | 'low' | 'high' | 'name'

export default function V16ProductGrid({ category, searchQuery, onViewProduct }: { category: string; searchQuery: string; onViewProduct?: (id: number) => void }) {
  const [sort, setSort] = useState<Sort>('default')

  const list = useMemo(() => {
    let list = [...v16Products]

    if (searchQuery) {
      list = list.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    } else if (category !== 'Home' && category !== 'Shop') {
      list = list.filter((p) => p.category === category)
    }

    const featured = getFeaturedOrder()
    list.sort((a, b) => featured.indexOf(a.id) - featured.indexOf(b.id))

    if (sort === 'low') list.sort((a, b) => a.price - b.price)
    if (sort === 'high') list.sort((a, b) => b.price - a.price)
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))

    return list
  }, [category, searchQuery, sort])

  return (
    <div className="catalogue-section">
      <div className="heading flex items-center justify-between gap-3 mb-5 flex-wrap">
        <h2 className="text-3xl md:text-[40px] font-normal m-0">
          {searchQuery ? 'Search results' : category === 'Home' ? 'most loved products' : category}
        </h2>
        <div className="flex items-center gap-3">
          <button
            id="viewall"
            onClick={() => {
              if (onViewProduct) onViewProduct(-1)
            }}
            className="border-0 bg-white text-base cursor-pointer"
          >
            View all
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            aria-label="Sort products"
            className="px-3 py-2 border border-gray-400 rounded text-sm"
          >
            <option value="default">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-[22px] catalogue-grid" id="grid">
        {list.map((product) => (
          <V16ProductCard key={product.id} product={product} />
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-gray-500 py-8">No matching products.</p>}
    </div>
  )
}
