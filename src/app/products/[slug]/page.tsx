import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getV16ProductBySlug, v16Products, getDiscountPercent, getV16ProductById, slugMap } from '@/lib/v16-products'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export function generateStaticParams() {
  return v16Products.map((p) => ({ slug: slugMap[p.id] }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = getV16ProductBySlug(params.slug)
  if (!product) return { title: 'Product Not Found' }
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coleusherbs.com'
  const productUrl = `${baseUrl}/products/${slugMap[product.id]}`
  return {
    title: `${product.name} | COLEUS HERBS`,
    description: `${product.title}. ${product.description}`,
    alternates: { canonical: productUrl },
  }
}

export default function V16ProductPage({ params }: { params: { slug: string } }) {
  const product = getV16ProductBySlug(params.slug)
  if (!product) notFound()

  const relatedProducts = v16Products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 5)

  return (
    <main>
      <nav aria-label="Breadcrumb" className="border-b border-gray-100 py-4 px-[5%]">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div>
      </nav>

      <section className="detailpage max-w-[1350px] mx-auto px-[4%] py-8">
        <div className="detailtop grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <img id="main-product-image" src={product.image} alt={product.name} className="w-full max-h-[300px] object-contain rounded-[12px]" />
            {product.gallery && product.gallery.length > 1 && <ProductThumbs product={product} />}
          </div>
          <div className="purchase">
            <h1 className="text-[30px] font-normal m-0 mb-3 leading-[1.25]">{product.name} | {product.size}</h1>
            <p className="detailprice text-[20px] m-0 mb-2">
              <del className="text-gray-500">Rs. {product.mrp.toFixed(2)}</del>{' '}
              <span className="text-black font-bold ml-2">Rs. {product.price.toFixed(2)}</span>
            </p>
            <V16ReviewsBadge productId={product.id} />
            <label className="block text-sm font-medium mb-1 mt-4">Size</label>
            <div className="packbox border border-black rounded-[5px] p-2.5 mb-2.5 text-[14px]">
              <small className="bg-[#fff0ee] text-[#ad493e] px-[3px] py-[3px] rounded-sm">Sale {getDiscountPercent(product)}% off</small>
              <div>{product.size} (Pack of 1)</div>
              <b>Rs. {product.price.toFixed(2)}</b>{' '}
              <del>MRP Rs. {product.mrp.toFixed(2)}</del>
              <div className="text-gray-500 text-[12px]">Illustrative price</div>
            </div>
            <div className="purchase-row flex gap-2.5 mt-4">
              <div className="stepper flex items-center border border-black rounded-full overflow-hidden flex-0 w-[106px]">
                <StepperButton productId={product.id} />
              </div>
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    const qtyInput = document.getElementById('qty') as HTMLInputElement | null
                    const qty = Math.max(1, Math.min(99, qtyInput ? Number(qtyInput.value) : 1))
                    const cart = JSON.parse(localStorage.getItem('coleus-cart') || '{}')
                    cart[product.id] = (cart[product.id] || 0) + Math.floor(qty)
                    localStorage.setItem('coleus-cart', JSON.stringify(cart))
                    window.dispatchEvent(new Event('cart-updated'))
                    window.dispatchEvent(new CustomEvent('coleus-cart-changed', { detail: cart }))
                  }
                }}
                className="outline-buy flex-1 border border-black bg-white rounded-[12px] py-3 px-4 cursor-pointer text-sm font-medium hover:bg-gray-50"
              >
                Add to cart
              </button>
            </div>
            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  const qty = Math.max(1, Math.min(99, Number(document.getElementById('qty')?.value) || 1))
                  const cart = JSON.parse(localStorage.getItem('coleus-cart') || '{}')
                  cart[product.id] = (cart[product.id] || 0) + Math.floor(qty)
                  localStorage.setItem('coleus-cart', JSON.stringify(cart))
                  window.dispatchEvent(new Event('cart-updated'))
                  window.dispatchEvent(new CustomEvent('coleus-cart-changed', { detail: cart }))
                  alert('Checkout preview\n\nLive ordering is disabled until merchant, shipping and payment settings are configured. No personal information or payment is collected.')
                }
              }}
              className="primary buy-now w-full bg-black text-white border-0 rounded-[12px] py-3 mt-2.5 cursor-pointer font-medium text-sm hover:bg-black/80"
            >
              Buy it now
            </button>
            <div className="trust-strip grid grid-cols-3 gap-2 bg-[#f6f7fa] p-3.5 mt-4 text-center">
              <div><span>🌿</span><strong className="block text-[clamp(13px,1.5vw,23px)]">Botanical care</strong><p className="text-gray-600 text-[14px] m-0">Explore our collection</p></div>
              <div><span>🧴</span><strong className="block text-[clamp(13px,1.5vw,23px)]">Product details</strong><p className="text-gray-600 text-[14px] m-0">Read before use</p></div>
              <div><span>🔒</span><strong className="block text-[clamp(13px,1.5vw,23px)]">Payment</strong><p className="text-gray-600 text-[14px] m-0">Checkout preview</p></div>
            </div>
          </div>
        </div>

        <section className="description max-w-[1000px] mx-auto mt-12 leading-[1.7] text-[17px]">
          <h2 className="text-[30px] font-normal mb-4">{product.name} – {product.size}</h2>
          <h3 className="text-xl font-medium mb-2">🌿 Product Description</h3>
          <h3 className="text-xl font-medium mb-2">{product.title}</h3>
          <p>{product.description}</p>
          {product.contents && product.contents.length > 0 && (
            <>
              <h3 className="text-xl font-medium mt-6 mb-2">What's Inside the Combo?</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr><th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #ddd' }}>Product</th><th style={{ textAlign: 'center', padding: 8, borderBottom: '1px solid #ddd' }}>Quantity</th></tr>
                </thead>
                <tbody>
                  {product.contents.map((c) => (
                    <tr key={c}><td style={{ padding: 8, borderBottom: '1px solid #ddd' }}>{c}</td><td style={{ textAlign: 'center', padding: 8, borderBottom: '1px solid #ddd' }}>100 g</td></tr>
                  ))}
                  <tr><th style={{ textAlign: 'left', padding: 8 }}>Total</th><th style={{ textAlign: 'center', padding: 8 }}>{product.contents.length * 100} g</th></tr>
                </tbody>
              </table>
            </>
          )}
          <h3 className="text-xl font-medium mt-6 mb-2">Why Choose {product.name}?</h3>
          <ul className="list-disc pl-6">
            <li>Convenient {product.size} pack</li>
            <li>Designed for the intended botanical care routine</li>
            <li>{product.title}</li>
          </ul>
          <hr className="border-0 border-t border-gray-200 my-7" />
          <h2 className="text-[30px] font-normal mb-3">How to Use</h2>
          <p>{product.use}</p>
          <hr className="border-0 border-t border-gray-200 my-7" />
          <h2 className="text-[30px] font-normal mb-3">Ingredients</h2>
          <p>{product.contents ? product.contents.join(', ') : product.name}. Full ingredient list and purity claims pending label verification.</p>
          <h2 className="text-[30px] font-normal mb-3 mt-6">Safety Information</h2>
          <p>Follow the approved product label. For external products, patch test before use. Discontinue if irritation occurs. Keep away from children.</p>
          <h2 className="text-[30px] font-normal mb-3 mt-6">Complete Product Details</h2>
          <table className="specs border-collapse w-full">
            <tbody>
              <tr><th className="border border-gray-300 px-3 py-2 text-left">Product</th><td className="border border-gray-300 px-3 py-2">{product.name}</td></tr>
              <tr><th className="border border-gray-300 px-3 py-2 text-left">Brand</th><td className="border border-gray-300 px-3 py-2">COLEUS</td></tr>
              <tr><th className="border border-gray-300 px-3 py-2 text-left">Net contents</th><td className="border border-gray-300 px-3 py-2">{product.size}</td></tr>
              <tr><th className="border border-gray-300 px-3 py-2 text-left">Category</th><td className="border border-gray-300 px-3 py-2">{product.category}</td></tr>
              <tr><th className="border border-gray-300 px-3 py-2 text-left">Manufacturer &amp; shelf life</th><td className="border border-gray-300 px-3 py-2">Pending confirmation</td></tr>
            </tbody>
          </table>
        </section>

        <V16ReviewsSection productId={product.id} />

        {relatedProducts.length > 0 && (
          <section className="related mt-12">
            <h2 className="text-[30px] font-normal mb-5">You may also like</h2>
            <div className="grid grid-cols-4 gap-[22px]">
              {relatedProducts.map((p) => (
                <V16ProductCardWrapper key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  )
}

function ProductThumbs({ product }: { product: { id: number; name: string; image: string; gallery?: string[] } }) {
  const [mainSrc, setMainSrc] = useState(product.image)
  return (
    <div className="product-thumbs flex gap-3 mt-3">
      {(product.gallery || [product.image]).map((src, i) => (
        <button
          key={i}
          type="button"
          onClick={() => {
            const img = document.getElementById('main-product-image') as HTMLImageElement | null
            if (img) img.src = src
          }}
          aria-label={`View product image ${i + 1}`}
          className={`w-[85px] p-1 border rounded-[8px] bg-white cursor-pointer ${src === mainSrc ? 'border-black' : 'border-gray-300'}`}
        >
          <img src={src} alt={`${product.name} view ${i + 1}`} className="w-full h-[76px] object-contain" />
        </button>
      ))}
    </div>
  )
}

function StepperButton({ productId }: { productId: number }) {
  return (
    <>
      <button
        aria-label="Decrease quantity"
        onClick={() => {
          const qty = document.getElementById('qty') as HTMLInputElement | null
          if (qty) qty.value = String(Math.max(1, (Number(qty.value) || 1) - 1))
        }}
        className="bg-white border-0 p-3 cursor-pointer"
      >
        −
      </button>
      <input id="qty" type="number" min="1" max="99" defaultValue={1} aria-label="Quantity" className="border-0 w-9 text-center p-0" />
      <button
        aria-label="Increase quantity"
        onClick={() => {
          const qty = document.getElementById('qty') as HTMLInputElement | null
          if (qty) qty.value = String(Math.min(99, (Number(qty.value) || 1) + 1))
        }}
        className="bg-white border-0 p-3 cursor-pointer"
      >
        +
      </button>
    </>
  )
}

function V16ProductCardWrapper({ product }: { product: { id: number; name: string; price: number; mrp: number; size: string; image: string } }) {
  const discount = getDiscountPercent({ price: product.price, mrp: product.mrp, size: product.size })
  return (
    <article className="product relative min-w-0 border border-black rounded-[20px] overflow-hidden text-center flex flex-col">
      <span className="sale absolute right-2.5 top-2.5 bg-white rounded-full px-[10px] py-[10px] text-xs font-semibold z-10">Sale {discount}%</span>
      <Link href={`/products/${product.id}`} className="block">
        <img src={product.image} alt={product.name} loading="lazy" className="w-full aspect-square object-cover bg-white cursor-pointer" />
      </Link>
      <h3 className="text-[16px] font-medium mx-3 mt-3 mb-2 text-left">
        <Link href={`/products/${product.id}`} className="text-inherit no-underline">{product.name} | {product.size}</Link>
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
          }
        }}
        className="add w-full bg-black text-white border-0 rounded-[40px] mx-5 mb-6 mt-auto py-[12px] text-[13px] font-bold cursor-pointer hover:bg-black/80"
      >
        ADD TO CART
      </button>
    </article>
  )
}

function V16ReviewsBadge({ productId }: { productId: number }) {
  const [reviews, setReviews] = useState<Record<string, { name: string; title: string; body: string; rating: number }>>({})
  useEffect(() => {
    try { setReviews(JSON.parse(localStorage.getItem('coleus-reviews-v1') || '{}')) } catch { setReviews({}) }
  }, [])
  const productReviews = reviews[productId] || []
  const avg = productReviews.length ? productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length : 0
  return (
    <div className="reviews text-[#168575] mx-3 mb-2 text-left text-[13px]">
      {productReviews.length > 0 ? `${'★'.repeat(Math.round(avg))}${'☆'.repeat(5 - Math.round(avg))} ${productReviews.length} review${productReviews.length === 1 ? '' : 's'}` : 'No reviews yet'}
    </div>
  )
}

function V16ReviewsSection({ productId }: { productId: number }) {
  const [reviews, setReviews] = useState<Record<string, { name: string; title: string; body: string; rating: number }>>({})
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', title: '', body: '', rating: 5 })
  useEffect(() => {
    try { setReviews(JSON.parse(localStorage.getItem('coleus-reviews-v1') || '{}')) } catch { setReviews({}) }
  }, [])
  const productReviews = reviews[productId] || []
  const n = productReviews.length
  const avg = n ? productReviews.reduce((sum, r) => sum + r.rating, 0) / n : 0
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.title || !formData.body) return
    const next = { ...reviews }
    next[productId] = [{ ...formData, rating: Number(formData.rating) }, ...(next[productId] || [])]
    setReviews(next)
    localStorage.setItem('coleus-reviews-v1', JSON.stringify(next))
    setFormData({ name: '', title: '', body: '', rating: 5 })
    setShowForm(false)
  }
  return (
    <section className="customer-reviews mt-12 mx-auto max-w-[1100px] border-b border-gray-200 py-5 px-0">
      <h2 className="text-center font-normal text-[22px] m-0 mb-6">Customer Reviews</h2>
      <div className="review-summary grid grid-cols-1 md:grid-cols-3 items-center text-center">
        <div className="p-3">
          <span className="text-[#108374] text-[17px] whitespace-nowrap">{'★'.repeat(Math.round(avg))}{'☆'.repeat(5 - Math.round(avg))}</span>
          <br />{n ? avg.toFixed(2) + ' out of 5' : 'Not rated yet'}<br />Based on {n} review{n === 1 ? '' : 's'}
        </div>
        <div className="p-3">
          {[5,4,3,2,1].map((k) => {
            const count = productReviews.filter((x) => x.rating === k).length
            return (
              <div key={k} className="rating-line">
                <span className="rating-stars">{'★'.repeat(k)}{'☆'.repeat(5 - k)}</span>
                <div className="rating-track"><span style={{ width: `${n ? 100 * count / n : 0}%` }} /></div>
                <span>{count}</span>
              </div>
            )
          })}
        </div>
        <div className="p-3">
          <button type="button" onClick={() => setShowForm((v) => !v)} className="review-button">{showForm ? 'Close form' : 'Write a review'}</button>
        </div>
      </div>

      {showForm && (
        <form className="review-form" onSubmit={submit}>
          <label>Name<input name="name" value={formData.name} onChange={(e) => setFormData((f) => ({ ...f, name: e.target.value }))} required maxLength={80} className="block w-full border border-gray-400 rounded px-3 py-2 mt-2" /></label>
          <label>Rating<select name="rating" value={formData.rating} onChange={(e) => setFormData((f) => ({ ...f, rating: Number(e.target.value) }))} className="block w-full border border-gray-400 rounded px-3 py-2 mt-2">{[5,4,3,2,1].map((k) => <option key={k} value={k}>{k} star{k === 1 ? '' : 's'}</option>)}</select></label>
          <label>Review title<input name="title" value={formData.title} onChange={(e) => setFormData((f) => ({ ...f, title: e.target.value }))} required maxLength={120} className="block w-full border border-gray-400 rounded px-3 py-2 mt-2" /></label>
          <label>Your review<textarea name="body" value={formData.body} onChange={(e) => setFormData((f) => ({ ...f, body: e.target.value }))} required maxLength={1500} className="block w-full border border-gray-400 rounded px-3 py-2 mt-2 min-h-[100px]" /></label>
          <button type="submit" className="review-button mt-3">Submit review</button>
          <p className="review-note">Preview: reviews are saved on this browser only.</p>
        </form>
      )}

      <div className="mt-6">
        {productReviews.map((x, idx) => (
          <article key={idx} className="review-entry">
            <span className="rating-stars">{'★'.repeat(x.rating)}{'☆'.repeat(5 - x.rating)}</span>
            <h3 className="m-0 mt-1">{x.title}</h3>
            <p className="m-0">{x.body}</p>
            <small>— {x.name}</small>
          </article>
        ))}
      </div>
    </section>
  )
}
