export interface Pricing {
  mrp: number // ₹ recommended MRP (strike-through price)
  price: number // ₹ recommended selling price
  size: string // headline pack size the price applies to
}

export interface BulkPrice {
  size: string
  pricePerKg: number // ₹ per kg for this bulk pack size
}

export interface Product {
  slug: string
  name: string
  shortName: string
  category: string
  description: string
  benefits: string[]
  applications: string[]
  packagingSizes: string[]
  image: string
  // Optional multi-image gallery (main image first, additional images after).
  // Rendered as a main image + thumbnail rail on the product detail page and
  // emitted as a schema.org image list in the Product JSON-LD.
  gallery?: string[]
  color: string
  icon: string
  // Approved retail pricing (PIORA-benchmarked, user-approved 2026-12-14).
  // Absent where the product is B2B/enquiry-only (Herbal Extracts) —
  // no public price is shown for those, and no incomplete Offer schema
  // is emitted.
  pricing?: Pricing
  // Approved bulk-tier pricing (user-approved 2026-12-15, ladder from
  // docs/pricing-comparison-piora.md §5): 1kg −10%, 5kg −20%, 25kg −30%,
  // 50kg −35% off the implied per-kg retail selling price, rounded up to
  // the nearest ₹5. Powders only; finished products & extracts stay
  // on-enquiry.
  bulkPrices?: BulkPrice[]
  marketplaceUrls?: {
    amazon?: string
    flipkart?: string
    meesho?: string
  }
}

// Approved price list (100g / headline pack) — MRP ₹, selling ₹:
//   neem 199/129 · ashwagandha 500/325 · amla 300/199 · moringa 300/199 ·
//   tulsi 249/165 · shikakai 300/199 · reetha 275/179 · multani mitti 245/159 ·
//   aloe vera 230/149 · indigo 290/189 · mehndi 249/165 · bhringraj 300/199 ·
//   hibiscus 345/225 · rosemary 249/165 · charcoal face wash (100ml) 349/229 ·
//   hair color (60g) 599/399 · body lotion (300ml) 450/299
// Bulk (5kg/25kg/50kg) prices intentionally excluded — on enquiry.

export const products: Product[] = [
  {
    slug: 'neem-powder',
    name: 'Neem Powder',
    shortName: 'Neem',
    category: 'Herbal Powders',
    description: 'Pure, finely ground Neem powder sourced from premium quality neem leaves. Rich in natural compounds and antioxidants, known for its traditional uses in skincare and wellness applications.',
    benefits: ['Rich in antioxidants', 'Natural antibacterial properties', 'Supports skin health', 'Promotes healthy hair', 'Traditional Ayurvedic ingredient', 'Pure and chemical-free'],
    applications: ['Skincare and face packs', 'Hair care formulations', 'Organic farming', 'Ayurvedic preparations', 'Natural pest control'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/neem-powder-1.webp',
    color: 'green',
    icon: '🌿',
    pricing: { mrp: 199, price: 129, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1165 },
      { size: '5kg', pricePerKg: 1035 },
      { size: '25kg', pricePerKg: 905 },
      { size: '50kg', pricePerKg: 840 },
    ],
  },
  {
    slug: 'ashwagandha-powder',
    name: 'Ashwagandha Powder',
    shortName: 'Ashwagandha',
    category: 'Ayurvedic Herbs',
    description: 'Premium Ashwagandha powder from carefully selected roots. A revered adaptogenic herb in Ayurveda, known for its potential to support overall wellness and vitality.',
    benefits: ['Adaptogenic herb', 'Supports energy levels', 'Helps manage stress', 'Rich in iron', 'Traditional Ayurvedic supplement', 'Pure root powder'],
    applications: ['Dietary supplements', 'Ayurvedic formulations', 'Herbal teas and drinks', 'Wellness products', 'Functional foods'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/ashwagandha-powder-1.webp',
    color: 'amber',
    icon: '⚡',
    pricing: { mrp: 500, price: 325, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 2925 },
      { size: '5kg', pricePerKg: 2600 },
      { size: '25kg', pricePerKg: 2275 },
      { size: '50kg', pricePerKg: 2115 },
    ],
  },
  {
    slug: 'amla-powder',
    name: 'Amla Powder',
    shortName: 'Amla',
    category: 'Herbal Powders',
    description: 'Pure Amla powder made from dried Indian gooseberry. Exceptionally rich in Vitamin C and natural antioxidants, a cornerstone of Ayurvedic nutrition and wellness.',
    benefits: ['Rich in Vitamin C', 'Powerful antioxidant', 'Supports immune health', 'Promotes healthy skin', 'Natural hair care ingredient', 'Nutrient-dense superfood'],
    applications: ['Dietary supplements', 'Hair care products', 'Skincare formulations', 'Ayurvedic preparations', 'Herbal juices'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/amla-powder-1.webp',
    gallery: ['/images/products/amla-powder-1.webp', '/images/products/amla-powder-2.webp'],
    color: 'yellow-green',
    icon: '🍃',
    pricing: { mrp: 300, price: 199, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1795 },
      { size: '5kg', pricePerKg: 1595 },
      { size: '25kg', pricePerKg: 1395 },
      { size: '50kg', pricePerKg: 1295 },
    ],
  },
  {
    slug: 'moringa-powder',
    name: 'Moringa Powder',
    shortName: 'Moringa',
    category: 'Superfood Powders',
    description: 'Nutrient-rich Moringa powder from organically grown Moringa oleifera leaves. A complete superfood packed with vitamins, minerals, and protein.',
    benefits: ['Rich in vitamins and minerals', 'Complete plant protein', 'Natural energy booster', 'Supports nutrition', 'High antioxidant content', 'Gluten-free'],
    applications: ['Nutritional supplements', 'Smoothies and shakes', 'Functional foods', 'Herbal teas', 'Animal feed additive'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/moringa-powder-1.webp',
    color: 'teal',
    icon: '🌱',
    pricing: { mrp: 300, price: 199, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1795 },
      { size: '5kg', pricePerKg: 1595 },
      { size: '25kg', pricePerKg: 1395 },
      { size: '50kg', pricePerKg: 1295 },
    ],
  },
  {
    slug: 'tulsi-powder',
    name: 'Tulsi Powder',
    shortName: 'Tulsi',
    category: 'Herbal Powders',
    description: 'Pure Tulsi (Holy Basil) powder made from premium quality dried leaves. A sacred herb in Ayurveda known for its wellness properties.',
    benefits: ['Adaptogenic herb', 'Supports respiratory health', 'Rich in antioxidants', 'Traditional Ayurvedic herb', 'Natural wellness ingredient', 'Chemical-free processing'],
    applications: ['Herbal teas', 'Ayurvedic preparations', 'Wellness supplements', 'Skincare products', 'Aromatherapy blends'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/tulsi-powder-1.webp',
    color: 'emerald',
    icon: '🪴',
    pricing: { mrp: 249, price: 165, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1485 },
      { size: '5kg', pricePerKg: 1320 },
      { size: '25kg', pricePerKg: 1155 },
      { size: '50kg', pricePerKg: 1075 },
    ],
  },
  {
    slug: 'shikakai-powder',
    name: 'Shikakai Powder',
    shortName: 'Shikakai',
    category: 'Herbal Hair Care',
    description: 'Natural Shikakai powder from authentic Acacia concinna pods. A traditional Ayurvedic hair cleanser and conditioner for healthy hair.',
    benefits: ['Natural hair cleanser', 'Strengthens hair', 'Conditions naturally', 'pH balanced', 'Free from harsh chemicals', 'Traditional hair care'],
    applications: ['Hair care formulations', 'Natural shampoos', 'Hair packs', 'Conditioning treatments', 'Herbal hair products'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/shikakai-powder-1.webp',
    gallery: ['/images/products/shikakai-powder-1.webp', '/images/products/shikakai-powder-2.webp'],
    color: 'brown',
    icon: '💆',
    pricing: { mrp: 300, price: 199, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1795 },
      { size: '5kg', pricePerKg: 1595 },
      { size: '25kg', pricePerKg: 1395 },
      { size: '50kg', pricePerKg: 1295 },
    ],
  },
  {
    slug: 'reetha-powder',
    name: 'Reetha Powder',
    shortName: 'Reetha',
    category: 'Herbal Hair Care',
    description: 'Pure Reetha (Soapnut) powder from natural soapnuts. A natural surfactant used for centuries as a gentle cleanser and hair care ingredient.',
    benefits: ['Natural surfactant', 'Gentle cleansing action', 'Lice-repellent properties', 'Antifungal properties', 'Eco-friendly alternative', 'Chemical-free'],
    applications: ['Natural shampoos', 'Hair care formulations', 'Skin cleansers', 'Laundry products', 'Herbal cleaning products'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/reetha-powder-1.webp',
    gallery: ['/images/products/reetha-powder-1.webp', '/images/products/reetha-powder-2.webp'],
    color: 'olive',
    icon: '🧼',
    pricing: { mrp: 275, price: 179, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1615 },
      { size: '5kg', pricePerKg: 1435 },
      { size: '25kg', pricePerKg: 1255 },
      { size: '50kg', pricePerKg: 1165 },
    ],
  },
  {
    slug: 'multani-mitti',
    name: 'Multani Mitti',
    shortName: 'Multani Mitti',
    category: 'Natural Clays',
    description: 'Premium Multani Mitti (Fuller\'s Earth) powder, a natural clay known for its oil-absorbing and purifying properties. Ideal for skincare and cosmetic applications.',
    benefits: ['Absorbs excess oil', 'Deep skin cleansing', 'Natural exfoliant', 'Refines pores', 'Soothes skin irritation', '100% natural clay'],
    applications: ['Face masks and packs', 'Skincare formulations', 'Cosmetic preparations', 'Oil absorbent', 'Natural cleanser'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/multani-mitti-1.webp',
    color: 'stone',
    icon: '🏺',
    pricing: { mrp: 245, price: 159, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1435 },
      { size: '5kg', pricePerKg: 1275 },
      { size: '25kg', pricePerKg: 1115 },
      { size: '50kg', pricePerKg: 1035 },
    ],
  },
  {
    slug: 'aloe-vera-powder',
    name: 'Aloe Vera Powder',
    shortName: 'Aloe Vera',
    category: 'Herbal Powders',
    description: 'Pure Aloe Vera powder from dehydrated inner leaf gel. Retains the natural goodness of aloe for use in skincare, haircare, and wellness products.',
    benefits: ['Soothing properties', 'Hydrating for skin', 'Natural aloin-free', 'Rich in nutrients', 'Supports skin health', 'Pure inner leaf gel'],
    applications: ['Skincare products', 'Hair care formulations', 'Cosmetic preparations', 'Beverage additives', 'Dietary supplements'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/aloe-vera-powder-1.webp',
    color: 'light-green',
    icon: '💚',
    pricing: { mrp: 230, price: 149, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1345 },
      { size: '5kg', pricePerKg: 1195 },
      { size: '25kg', pricePerKg: 1045 },
      { size: '50kg', pricePerKg: 970 },
    ],
  },
  {
    slug: 'indigo-powder',
    name: 'Indigo Powder',
    shortName: 'Indigo',
    category: 'Herbal Powders',
    description: 'Pure Indigo powder from natural Indigofera tinctoria leaves. A traditional herbal dye and care ingredient with natural conditioning properties.',
    benefits: ['Natural herbal dye', 'Hair conditioning', 'Traditional use', 'Pure plant-based', 'Chemical-free', 'Natural origin'],
    applications: ['Natural hair color', 'Hair care formulations', 'Textile dyeing', 'Herbal preparations', 'Beauty products'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/indigo-powder-1.webp',
    color: 'indigo',
    icon: '💙',
    pricing: { mrp: 290, price: 189, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1705 },
      { size: '5kg', pricePerKg: 1515 },
      { size: '25kg', pricePerKg: 1325 },
      { size: '50kg', pricePerKg: 1230 },
    ],
  },
  {
    slug: 'mehndi-powder',
    name: 'Mehndi Powder',
    shortName: 'Mehndi',
    category: 'Herbal Hair Care',
    description: 'Premium Mehndi (Henna) powder from finely ground Lawsonia inermis leaves. A traditional natural hair color and care product with conditioning benefits.',
    benefits: ['Natural hair color', 'Conditions hair', 'Covers greys naturally', 'Safe and chemical-free', 'Traditional beauty ingredient', 'Pure henna powder'],
    applications: ['Natural hair coloring', 'Hair care', 'Body art', 'Conditioning treatments', 'Herbal hair products'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/mehndi-powder-1.webp',
    color: 'red',
    icon: '🎨',
    pricing: { mrp: 249, price: 165, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1485 },
      { size: '5kg', pricePerKg: 1320 },
      { size: '25kg', pricePerKg: 1155 },
      { size: '50kg', pricePerKg: 1075 },
    ],
  },
  {
    slug: 'bhringraj-powder',
    name: 'Bhringraj Powder',
    shortName: 'Bhringraj',
    category: 'Ayurvedic Herbs',
    description: 'Pure Bhringraj powder from Eclipta alba leaves. A revered Ayurvedic herb traditionally used for hair care and overall wellness.',
    benefits: ['Traditional hair care herb', 'Supports healthy hair', 'Ayurvedic formulation', 'Rich in nutrients', 'Pure leaf powder', 'Chemical-free'],
    applications: ['Hair care formulations', 'Ayurvedic preparations', 'Hair oils', 'Herbal supplements', 'Wellness products'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/bhringraj-powder-1.webp',
    gallery: ['/images/products/bhringraj-powder-1.webp', '/images/products/bhringraj-powder-2.webp'],
    color: 'green',
    icon: '🌿',
    pricing: { mrp: 300, price: 199, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1795 },
      { size: '5kg', pricePerKg: 1595 },
      { size: '25kg', pricePerKg: 1395 },
      { size: '50kg', pricePerKg: 1295 },
    ],
  },
  {
    slug: 'hibiscus-powder',
    name: 'Hibiscus Powder',
    shortName: 'Hibiscus',
    category: 'Herbal Powders',
    description: 'Pure Hibiscus powder from dried Hibiscus sabdariffa flowers and leaves. A beautiful and beneficial herb for hair care and wellness.',
    benefits: ['Natural hair care', 'Rich in antioxidants', 'Supports healthy hair', 'Traditional beauty herb', 'Pure flower powder', 'Chemical-free'],
    applications: ['Hair care formulations', 'Natural shampoos', 'Herbal teas', 'Skincare products', 'Ayurvedic preparations'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/hibiscus-powder-1.webp',
    gallery: ['/images/products/hibiscus-powder-1.webp', '/images/products/hibiscus-powder-2.webp'],
    color: 'red',
    icon: '🌺',
    pricing: { mrp: 345, price: 225, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 2025 },
      { size: '5kg', pricePerKg: 1800 },
      { size: '25kg', pricePerKg: 1575 },
      { size: '50kg', pricePerKg: 1465 },
    ],
  },
  {
    slug: 'rosemary-leaves',
    name: 'Rosemary Leaves',
    shortName: 'Rosemary',
    category: 'Herbal Powders',
    description: 'Premium dried Rosemary leaves (Rosmarinus officinalis). A fragrant herb known for its culinary, aromatic, and wellness properties.',
    benefits: ['Rich in antioxidants', 'Supports cognitive function', 'Natural fragrance', 'Culinary and wellness use', 'Pure dried leaves', 'Chemical-free'],
    applications: ['Herbal teas', 'Aromatherapy', 'Culinary use', 'Hair care', 'Wellness products'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg', '50kg'],
    image: '/images/products/rosemary-leaves-1.webp',
    color: 'green',
    icon: '🌱',
    pricing: { mrp: 249, price: 165, size: '100g' },
    bulkPrices: [
      { size: '1kg', pricePerKg: 1485 },
      { size: '5kg', pricePerKg: 1320 },
      { size: '25kg', pricePerKg: 1155 },
      { size: '50kg', pricePerKg: 1075 },
    ],
  },
  {
    slug: 'charcoal-face-wash',
    name: 'Activated Charcoal Face Wash',
    shortName: 'Charcoal Face Wash',
    category: 'Skincare Products',
    description: 'Deep cleansing face wash with activated charcoal and aloe vera. Removes dirt, oil & impurities. Suitable for all skin types. 100ml tube.',
    benefits: ['Deep cleansing', 'Removes impurities', 'Absorbs toxins', 'Tightens pores', 'Smoothens skin', 'Brightens complexion'],
    applications: ['Daily face cleansing', 'Oily skin care', 'Acne-prone skin', 'Deep pore cleaning', 'Skincare routine'],
    packagingSizes: ['100ml', '200ml', '500ml'],
    image: '/images/products/charcoal-face-wash.jpg',
    color: 'gray',
    icon: '🧼',
    pricing: { mrp: 349, price: 229, size: '100ml' },
  },
  {
    slug: 'hair-color',
    name: 'Hair Color - Natural Brown',
    shortName: 'Hair Color',
    category: 'Hair Care',
    description: 'Premium ammonia-free hair color with peptide advantage. No PPD, no ammonia, long-lasting formula. Rebuilds keratin structure with scalp defense.',
    benefits: ['No PPD formula', 'No ammonia', 'Long lasting color', 'Repeptide keratin rebuild', 'Scalp defense', 'Non-reactive formula'],
    applications: ['Hair coloring', 'Gray coverage', 'Natural brown shade', 'Professional hair care', 'Home use'],
    packagingSizes: ['60g', '120g', '200g'],
    image: '/images/products/hair-color.jpg',
    color: 'brown',
    icon: '💇',
    pricing: { mrp: 599, price: 399, size: '60g' },
  },
  {
    slug: 'body-lotion',
    name: 'Honey & Almonds Body Lotion',
    shortName: 'Body Lotion',
    category: 'Body Care',
    description: 'Advanced nourishing body lotion with 100% pure almond oil, honey, and wheatgerm. 48-hour moisture with sunscreen protection. 300ml bottle.',
    benefits: ['48-hour moisture', 'Pure almond oil', 'Wheatgerm & sunscreen', 'Soft smooth skin', 'Deep nourishment', 'Non-greasy formula'],
    applications: ['Daily skin care', 'Dry skin care', 'Body moisturizing', 'After shower care', 'All skin types'],
    packagingSizes: ['200ml', '300ml', '500ml'],
    image: '/images/products/body-lotion.jpg',
    color: 'orange',
    icon: '🧴',
    pricing: { mrp: 450, price: 299, size: '300ml' },
  },
  {
    slug: 'herbal-extracts',
    name: 'Herbal Extracts',
    shortName: 'Herbal Extracts',
    category: 'Herbal Extracts',
    description: 'Concentrated herbal extracts prepared using standardized extraction methods. Available in various forms including liquid extracts, dry extracts, and standardized formulations.',
    benefits: ['Concentrated active compounds', 'Standardized quality', 'Consistent potency', 'Versatile applications', 'Scientifically prepared', 'Custom formulations available'],
    applications: ['Pharmaceutical formulations', 'Dietary supplements', 'Cosmetic products', 'Functional foods', 'Research and development'],
    packagingSizes: ['100g', '250g', '500g', '1kg', '5kg', '25kg'],
    image: '/images/products/herbal-extracts-1.webp',
    color: 'purple',
    icon: '🧪',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

// Whole-rupee discount percentage for approved retail prices.
export function getDiscountPct(pricing?: Pricing): number | undefined {
  if (!pricing || pricing.mrp <= 0 || pricing.price >= pricing.mrp) return undefined
  return Math.round(((pricing.mrp - pricing.price) / pricing.mrp) * 100)
}

// Verified botanical names — a factual reference only, NOT a health claim.
// Products with no single botanical origin (blends, minerals like Multani
// Mitti/fuller's earth, or finished formulations such as face wash, hair
// color, body lotion, and general extracts) are intentionally omitted so we
// never invent a botanical identity. Confirm each name before launch.
export const BOTANICAL_NAMES: Record<string, string> = {
  'neem-powder': 'Azadirachta indica',
  'ashwagandha-powder': 'Withania somnifera',
  'amla-powder': 'Phyllanthus emblica',
  'moringa-powder': 'Moringa oleifera',
  'tulsi-powder': 'Ocimum tenuisyncanum',
  'shikakai-powder': 'Acacia concinna',
  'reetha-powder': 'Sapindus emarginatus',
  'aloe-vera-powder': 'Aloe barbadensis',
  'indigo-powder': 'Indigofera tinctoria',
  'mehndi-powder': 'Lawsonia inermis',
  'bhringraj-powder': 'Eclipta alba',
  'hibiscus-powder': 'Hibiscus sabdariffa',
  'rosemary-leaves': 'Rosmarinus officinalis',
}

export function getBotanicalName(slug: string): string | undefined {
  return BOTANICAL_NAMES[slug]
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getAllProductSlugs(): string[] {
  return products.map((p) => p.slug)
}
