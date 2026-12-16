import Link from 'next/link'
import Image from 'next/image'
import { FaArrowRight } from 'react-icons/fa'
import { CATEGORY_GROUPS, productsInGroup } from '@/lib/collections'
import { SectionHeading } from './primitives'
import Reveal from './Reveal'

/**
 * "Featured Herbal Collections" — editorial, image-led category tiles
 * (the premium-shopping feel), wired to the ?category= filter on /products so
 * every tile is a real, working destination. Four curated collections keep the
 * grid balanced; each one is a genuine subset of the existing catalogue.
 */
const FEATURED = ['herbal-powders', 'hair-care', 'skin-care', 'wellness-superfoods'] as const

const TILES = FEATURED.map((slug) => {
  const group = CATEGORY_GROUPS.find((g) => g.slug === slug)!
  return {
    ...group,
    count: productsInGroup(group).length,
    image: group.tileImage ?? '/images/hero-main.webp',
  }
})

export default function FeaturedCollections() {
  return (
    <section className="py-20 md:py-28 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="Curated Assortments"
            title="Featured Herbal Collections"
            subtitle="Shoppable, themed collections drawn straight from our range — each tile opens its full category on the catalog."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {TILES.map((tile, i) => (
            <Reveal key={tile.slug} delay={i * 0.06}>
              <Link
                href={tile.link ?? `/products?category=${tile.slug}`}
                className="group relative block rounded-3xl overflow-hidden bg-white border border-gray-100 h-full"
              >
                <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
                  <Image
                    src={tile.image}
                    alt={tile.name}
                    fill
                    loading={i < 2 ? 'eager' : 'lazy'}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-950/25 to-transparent" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-300 mb-1.5">
                    {tile.count} products
                  </p>
                  <h3 className="text-2xl md:text-[1.7rem] font-serif font-semibold text-ivory leading-tight">
                    {tile.name}
                  </h3>
                  <p className="mt-1 text-sm text-ivory/70 max-w-md">{tile.tagline}</p>

                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-ivory">
                    <span className="relative w-16 h-px bg-ivory/40 overflow-hidden">
                      <span className="absolute inset-y-0 left-0 w-full bg-gold-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                    </span>
                    Shop the collection <FaArrowRight size={11} className="text-gold-300" />
                  </span>
                </div>

                {/* Gold corner */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold-400/70 rounded-tr-xl" />
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-primary-900 text-primary-900 font-semibold rounded-full hover:bg-primary-900 hover:text-ivory transition-colors"
          >
            Browse the full catalog <FaArrowRight size={14} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
