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
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-[22px]" id="grid">
        {list.map((product) => (
          <V16ProductCardWrapper key={product.id} product={product} onViewProduct={onViewProduct} />
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-gray-500 py-8">No matching products.</p>}
    </div>
  )
}

function V16ProductCardWrapper({ product, onViewProduct }: { product: typeof v16Products[0]; onViewProduct?: (id: number) => void }) {
  const discount = Math.round((1 - product.price / product.mrp) * 100)

  return (
    <article className="product relative min-w-0 border border-black rounded-[20px] overflow-hidden text-center flex flex-col">
      <span className="sale absolute right-2.5 top-2.5 bg-white rounded-full px-[10px] py-[10px] text-xs font-semibold z-10">
        Sale {discount}%
      </span>
      <Link href={`/products/${product.id}`} className="block">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full aspect-square object-cover bg-white cursor-pointer"
        />
      </Link>
      <h3 className="text-[16px] font-medium mx-3 mt-3 mb-2 text-left">
        <Link href={`/products/${product.id}`} className="text-inherit no-underline">
          {product.name} | {product.size}
        </Link>
      </h3>
      <p className="mx-3 mb-2 text-left">
        <del className="text-gray-500 text-[13px]">Rs. {product.mrp.toFixed(2)}</del>{' '}
        <b className="text-black">Rs. {product.price.toFixed(2)}</b>
      </p>
      <V16ReviewsBadge productId={product.id} />
      <button
        onClick={() => {
          if (typeof window !== 'undefined') {
            const cart = JSON.parse(localStorage.getItem('coleus-cart') || '{}')
            cart[product.id] = (cart[product.id] || 0) + 1
            localStorage.setItem('coleus-cart', JSON.stringify(cart))
            window.dispatchEvent(new Event('cart-updated'))
            window.dispatchEvent(new CustomEvent('coleus-cart-changed', { detail: cart }))
            onViewProduct?.(0)
          }
        }}
        className="add w-full bg-black text-white border-0 rounded-[40px] mx-5 mb-6 mt-auto py-[12px] text-[13px] font-bold cursor-pointer hover:bg-black/80"
      >
        ADD TO CART
      </button>
    </article>
  )
}

type Review = { name: string; title: string; body: string; rating: number }
type ReviewsMap = Record<string, Review[]>

function V16ReviewsBadge({ productId }: { productId: number }) {
  const [reviews, setReviews] = useState<ReviewsMap>({})

  useEffect(() => {
    try {
      setReviews(JSON.parse(localStorage.getItem('coleus-reviews-v1') || '{}'))
    } catch {
      setReviews({})
    }
  }, [])

  const productReviews = reviews[productId] || []
  const avg = productReviews.length ? productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length : 0

  return (
    <div className="reviews text-[#168575] mx-3 mb-2 text-left text-[13px]">
      {productReviews.length > 0
        ? `${'★'.repeat(Math.round(avg))}${'☆'.repeat(5 - Math.round(avg))} ${productReviews.length} review${productReviews.length === 1 ? '' : 's'}`
        : 'No reviews yet'}
    </div>
  )
}
