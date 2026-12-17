'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { V16Product } from '@/lib/v16-products'

type Review = { name: string; title: string; body: string; rating: number }
type ReviewsMap = Record<string, Review[]>

export default function V16ProductCard({ product }: { product: V16Product }) {
  const discount = Math.round((1 - product.price / product.mrp) * 100)

  return (
    <article className="product relative min-w-0 border border-black rounded-[20px] overflow-hidden text-center flex flex-col">
      <span className="sale absolute right-2.5 top-2.5 bg-white rounded-full px-[10px] py-[10px] text-xs font-semibold">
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
      <p className="mx-3 mb-3 text-left">
        <del className="text-gray-500 text-[13px]">Rs. {product.mrp.toFixed(2)}</del>{' '}
        <b className="text-black">Rs. {product.price.toFixed(2)}</b>
      </p>
      <V16ProductReviews productId={product.id} />
      <button
        onClick={() => {
          if (typeof window !== 'undefined') {
            const cart = JSON.parse(localStorage.getItem('coleus-cart') || '{}')
            cart[product.id] = (cart[product.id] || 0) + 1
            localStorage.setItem('coleus-cart', JSON.stringify(cart))
            window.dispatchEvent(new Event('cart-updated'))
            dispatchCartEvent(cart)
          }
        }}
        className="add w-full bg-black text-white border-0 rounded-[40px] mb-4 mt-auto py-[12px] text-[13px] font-bold cursor-pointer hover:bg-black/80 whitespace-nowrap"
      >
        ADD TO CART
      </button>
    </article>
  )
}

function dispatchCartEvent(cart: Record<number, number>) {
  window.dispatchEvent(new CustomEvent('coleus-cart-changed', { detail: cart }))
}

function V16ProductReviews({ productId }: { productId: number }) {
  const [reviews, setReviews] = useState<ReviewsMap>({})

  useEffect(() => {
    try {
      setReviews(JSON.parse(localStorage.getItem('coleus-reviews-v1') || '{}'))
    } catch {
      setReviews({})
    }
  }, [])

  const productReviews = reviews[productId] || []
  const avg = productReviews.length
    ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
    : 0

  return (
    <div className="reviews text-[#168575] mx-3 mb-3 text-left text-[13px]">
      {productReviews.length > 0
        ? `${'★'.repeat(Math.round(avg))}${'☆'.repeat(5 - Math.round(avg))} ${productReviews.length} review${productReviews.length === 1 ? '' : 's'}`
        : 'No reviews yet'}
    </div>
  )
}
