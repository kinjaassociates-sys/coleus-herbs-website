import { products } from './products'
import type { Product } from './products'

/**
 * Display-level category taxonomy for the premium storefront.
 *
 * The catalog filters on these groups; each group names the product slugs it
 * contains (products can appear under several groups — e.g. Shikakai is a
 * powder, a hair-care product and a raw herb). The underlying product data and
 * per-product URLs in src/lib/products.ts are untouched, so nothing in the
 * existing commerce / SEO layer changes.
 *
 * "Natural Ingredients" is an all-products catch-all and "Bulk & Wholesale" is
 * a commerce channel (links to the B2B enquiry page, not a filter).
 */
export interface CategoryGroup {
  /** URL-safe key, used in /products?category=<slug>. */
  slug: string
  /** Display name shown to shoppers. */
  name: string
  tagline: string
  icon: string
  /** Editorial banner image used on the featured-collection tile. */
  tileImage?: string
  /** Which products belong to this group. */
  slugs: string[]
  /** Set when the group is a channel/landing, not a product filter. */
  link?: string
}

export const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    slug: 'herbal-powders',
    name: 'Herbal Powders',
    tagline: 'Finely ground, pure botanicals',
    icon: '🌿',
    tileImage: '/images/hero-main.webp',
    slugs: [
      'neem-powder', 'amla-powder', 'tulsi-powder', 'moringa-powder',
      'shikakai-powder', 'reetha-powder', 'aloe-vera-powder', 'indigo-powder',
      'mehndi-powder', 'bhringraj-powder', 'hibiscus-powder', 'rosemary-leaves',
      'ashwagandha-powder', 'multani-mitti',
    ],
  },
  {
    slug: 'ayurvedic-herbs',
    name: 'Ayurvedic Herbs',
    tagline: 'Classical rasayana & adaptogenic herbs',
    icon: '⚡',
    tileImage: '/images/products/ashwagandha-powder-1.webp',
    slugs: [
      'ashwagandha-powder', 'bhringraj-powder', 'tulsi-powder',
      'neem-powder', 'amla-powder', 'reetha-powder', 'hibiscus-powder',
    ],
  },
  {
    slug: 'hair-care',
    name: 'Hair Care',
    tagline: 'Natural colour, cleansers & conditioning',
    icon: '💆',
    tileImage: '/images/products/hair-color.jpg',
    slugs: [
      'shikakai-powder', 'reetha-powder', 'mehndi-powder', 'bhringraj-powder',
      'indigo-powder', 'hibiscus-powder', 'rosemary-leaves', 'hair-color',
    ],
  },
  {
    slug: 'skin-care',
    name: 'Skin Care',
    tagline: 'Purifying clays, cleansers & care',
    icon: '✨',
    tileImage: '/images/products/charcoal-face-wash.jpg',
    slugs: [
      'charcoal-face-wash', 'multani-mitti', 'body-lotion',
      'aloe-vera-powder', 'neem-powder', 'ashwagandha-powder',
    ],
  },
  {
    slug: 'wellness-superfoods',
    name: 'Wellness & Superfoods',
    tagline: 'Nutrient-dense everyday nourishment',
    icon: '🌱',
    tileImage: '/images/products/moringa-powder-1.webp',
    slugs: [
      'moringa-powder', 'amla-powder', 'tulsi-powder',
      'ashwagandha-powder', 'rosemary-leaves', 'hibiscus-powder',
    ],
  },
  {
    slug: 'raw-herbs',
    name: 'Raw Herbs',
    tagline: 'Whole, sun-dried botanical material',
    icon: '🌾',
    slugs: [
      'rosemary-leaves', 'indigo-powder', 'hibiscus-powder', 'tulsi-powder',
      'neem-powder', 'aloe-vera-powder', 'shikakai-powder', 'reetha-powder',
      'mehndi-powder', 'bhringraj-powder',
    ],
  },
  {
    slug: 'herbal-extracts',
    name: 'Herbal Extracts',
    tagline: 'Standardised, concentrated actives',
    icon: '🧪',
    slugs: ['herbal-extracts'],
  },
  {
    slug: 'natural-ingredients',
    name: 'Natural Ingredients',
    tagline: 'The full botanical range',
    icon: '🍃',
    // Catch-all: every product in the catalogue.
    slugs: products.map((p) => p.slug),
  },
  {
    slug: 'bulk-wholesale',
    name: 'Bulk & Wholesale',
    tagline: 'Bulk, private label & export supply',
    icon: '📦',
    slugs: [],
    // Channel, not a filter — routes to the B2B enquiry page.
    link: '/b2b-enquiry',
  },
]

export function getCategoryGroup(slug: string): CategoryGroup | undefined {
  return CATEGORY_GROUPS.find((g) => g.slug === slug)
}

/** Products that belong to a category group (all products for the catch-all). */
export function productsInGroup(group: CategoryGroup): Product[] {
  if (group.slugs.length === 0 && group.link) return []
  const wanted = new Set(group.slugs)
  return products.filter((p) => wanted.has(p.slug))
}

/**
 * The four "Most Loved" picks — the community favourites shown as a carousel.
 * Chosen from the highest-appeal, broadly-used botanicals in the range.
 */
export const MOST_LOVED_SLUGS = [
  'neem-powder',
  'amla-powder',
  'tulsi-powder',
  'shikakai-powder',
  'moringa-powder',
  'bhringraj-powder',
  'hibiscus-powder',
  'rosemary-leaves',
]

export function mostLovedProducts(): Product[] {
  const wanted = new Set(MOST_LOVED_SLUGS)
  return products.filter((p) => wanted.has(p.slug))
}

/** The "Best Sellers" — the signature, highest-value picks (a 4-up grid). */
export const BEST_SELLER_SLUGS = [
  'ashwagandha-powder',
  'charcoal-face-wash',
  'hair-color',
  'body-lotion',
]

export function bestSellerProducts(): Product[] {
  const wanted = new Set(BEST_SELLER_SLUGS)
  return products.filter((p) => wanted.has(p.slug))
}
