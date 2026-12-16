'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { FaArrowDown, FaSearch, FaTimes, FaSlidersH } from 'react-icons/fa'
import { products } from '@/lib/products'
import type { Product } from '@/lib/products'
import { CATEGORY_GROUPS, productsInGroup, getCategoryGroup } from '@/lib/collections'
import { PageHeader } from './primitives'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name'

const SORT_LABELS: Record<SortKey, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  name: 'Name A–Z',
}

function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list]
  switch (sort) {
    case 'price-asc':
      copy.sort((a, b) => (a.pricing?.price ?? 0) - (b.pricing?.price ?? 0))
      break
    case 'price-desc':
      copy.sort((a, b) => (b.pricing?.price ?? 0) - (a.pricing?.price ?? 0))
      break
    case 'name':
      copy.sort((a, b) => a.name.localeCompare(b.name))
      break
    default:
      break // featured = catalog order
  }
  return copy
}

/**
 * The interactive catalog: category filter chips + sort + the results grid.
 * Reads `?category=` / `?sort=` from the URL (kept in the address bar, so
 * category-tile deep links work and filter state is shareable).
 */
function CatalogGrid() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Search is URL-driven (?q=) so the header search can deep-link to
  // /products?q=… and the filter state is shareable + back-button safe.
  // A local `draft` mirrors the box while typing; submit commits it to the URL.
  const query = searchParams.get('q') ?? ''
  const [draft, setDraft] = useState(query)
  const [draftStale, setDraftStale] = useState(false)
  const categorySlug = searchParams.get('category') ?? ''
  const sort = (searchParams.get('sort') as SortKey) || 'featured'
  const activeGroup = categorySlug ? getCategoryGroup(categorySlug) : undefined

  // Re-sync the box when the URL changes from outside (header search, back/forward).
  useEffect(() => {
    setDraft(query)
    setDraftStale(false)
  }, [query])

  const setParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === null || value === '') params.delete(key)
    else params.set(key, value)
    const qs = params.toString()
    router.replace(qs ? `/products?${qs}` : '/products', { scroll: false })
  }

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setParam('q', draft.trim() || null)
  }

  const baseList = useMemo(
    () => (activeGroup ? productsInGroup(activeGroup) : products),
    [activeGroup],
  )

  const results = useMemo(() => {
    let list = baseList
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortName.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.benefits.some((b) => b.toLowerCase().includes(q)),
      )
    }
    return sortProducts(list, sort)
  }, [baseList, query, sort])

  const resultTitle = activeGroup ? activeGroup.name : 'All Products'
  const resultCount = results.length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      {/* Filter toolbar */}
      <div className="bg-white rounded-3xl border border-gray-100 p-5 md:p-6 shadow-sm mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center gap-5 justify-between">
          {/* Category chips */}
          <div className="flex-1">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setParam('category', null)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  !activeGroup
                    ? 'bg-primary-700 text-white'
                    : 'bg-ivory border border-gray-200 text-gray-600 hover:border-gold-300'
                }`}
              >
                All
              </button>
              {CATEGORY_GROUPS.map((g) => (
                <button
                  key={g.slug}
                  type="button"
                  onClick={() => setParam('category', g.slug)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeGroup?.slug === g.slug
                      ? 'bg-primary-700 text-white'
                      : 'bg-ivory border border-gray-200 text-gray-600 hover:border-gold-300'
                  }`}
                >
                  {g.icon} {g.name}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase text-gray-400 hidden sm:inline">
              <FaSlidersH className="inline mr-1.5 -mt-0.5" size={12} />
              Sort
            </span>
            <select
              value={sort}
              onChange={(e) => setParam('sort', e.target.value === 'featured' ? null : e.target.value)}
              aria-label="Sort products"
              className="bg-ivory border border-gray-200 rounded-full px-4 py-2.5 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            >
              {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {SORT_LABELS[k]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search */}
        <form onSubmit={submitSearch} className="relative mt-5">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
          <input
            type="search"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value)
              setDraftStale(e.target.value !== query)
            }}
            placeholder="Search herbal powders, skincare, hair care…"
            aria-label="Search products"
            className="w-full pl-11 pr-4 py-3.5 bg-ivory border border-gray-200 rounded-full text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-transparent transition"
          />
          {draftStale && (
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-primary-700 text-white text-xs font-semibold rounded-full hover:bg-primary-800 transition-colors"
            >
              Search
            </button>
          )}
        </form>
      </div>

      {/* Results header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900">
            {resultTitle}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {resultCount} {resultCount === 1 ? 'product' : 'products'}
            {activeGroup ? ` in ${activeGroup.name}` : ' in our range'}
            {query.trim() ? ` · matching “${query.trim()}”` : ''}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {activeGroup && (
            <button
              type="button"
              onClick={() => setParam('category', null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-700 hover:text-gold-800 transition-colors"
            >
              <FaTimes size={12} /> Clear filter
            </button>
          )}
          {query.trim() && (
            <button
              type="button"
              onClick={() => {
                setDraft('')
                setParam('q', null)
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-800 transition-colors"
            >
              <FaTimes size={12} /> Clear search
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((p, i) => (
            <Reveal key={p.slug} delay={Math.min(i, 8) * 0.04}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-ivory rounded-3xl">
          <div className="text-5xl mb-4">🌿</div>
          <h3 className="text-xl font-sans font-semibold text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-500 mb-6">Try a different search term or clear the filters.</p>
          <button
            type="button"
            onClick={() => {
              setDraft('')
              // Clear category + search in one URL update (avoids a race
              // between two sequential router.replace calls).
              const params = new URLSearchParams(searchParams.toString())
              params.delete('category')
              params.delete('q')
              const qs = params.toString()
              router.replace(qs ? `/products?${qs}` : '/products', { scroll: false })
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
          >
            <FaTimes size={12} /> Reset filters
          </button>
        </div>
      )}
    </div>
  )
}

export default function ProductCatalog() {
  return (
    <>
      <PageHeader
        crumbs={['Home', 'Products']}
        kicker="The Range"
        title="Our Products"
        subtitle="Explore the complete range of premium herbal powders, Ayurvedic ingredients, and natural wellness products. All available for bulk orders and export."
      />

      {/* `CatalogGrid` uses useSearchParams — wrap in Suspense for static export. */}
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-3xl border border-gray-100 h-80 animate-pulse" />
              ))}
            </div>
          </div>
        }
      >
        <CatalogGrid />
      </Suspense>

      {/* B2B strip under the catalog — Aman light/teal band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <Reveal>
          <div className="relative bg-gold-500 rounded-3xl overflow-hidden p-8 md:p-12 text-center">
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-sans font-semibold tracking-tight text-white mb-3">
                Ordering in volume?
              </h3>
              <p className="text-white/80 max-w-xl mx-auto mb-7">
                Every product above is available in bulk tiers and for export, with private
                label options. Get a tailored wholesale quote.
              </p>
              <a
                href="/b2b-enquiry"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-gold-700 font-semibold rounded-full hover:bg-gray-50 transition-colors"
              >
                Request a bulk quote <FaArrowDown className="rotate-90" size={13} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  )
}
