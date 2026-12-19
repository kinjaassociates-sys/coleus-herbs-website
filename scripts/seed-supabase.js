const fs = require('fs')
const path = require('path')
const { createClient } = require('@supabase/supabase-js')

function loadEnv() {
  const envPath = path.resolve(__dirname, '..', '.env.local')
  const content = fs.readFileSync(envPath, 'utf8')
  const vars = {}
  for (const line of content.split('\n')) {
    const match = line.match(/^([A-Z_]+)=(.*)$/)
    if (match) vars[match[1]] = match[2].replace(/^"|"$/g, '')
  }
  return vars
}

const env = loadEnv()
const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

const db = createClient(supabaseUrl, serviceKey)

async function main() {
  console.log('Checking existing data...')

  const { count: productCount } = await db.from('products').select('*', { count: 'exact', head: true })
  console.log('Products count:', productCount || 0)

  const { count: bannerCount } = await db.from('hero_banners').select('*', { count: 'exact', head: true })
  console.log('Banners count:', bannerCount || 0)

  const { count: settingsCount } = await db.from('site_settings').select('*', { count: 'exact', head: true })
  console.log('Settings count:', settingsCount || 0)

  if ((productCount || 0) < 28) {
    console.log('\nInserting products...')
    const { error } = await db.from('products').insert(PRODUCTS)
    if (error) console.error('Products error:', error.message)
    else console.log('Products inserted successfully')
  } else {
    console.log('Products already seeded')
  }

  if ((bannerCount || 0) < 8) {
    console.log('\nInserting banners...')
    const { error } = await db.from('hero_banners').insert(BANNERS)
    if (error) console.error('Banners error:', error.message)
    else console.log('Banners inserted successfully')
  } else {
    console.log('Banners already seeded')
  }

  if ((settingsCount || 0) < 5) {
    console.log('\nInserting settings...')
    const { error } = await db.from('site_settings').insert(SETTINGS)
    if (error) console.error('Settings error:', error.message)
    else console.log('Settings inserted successfully')
  } else {
    console.log('Settings already seeded')
  }

  console.log('\nSeeding complete!')
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})

const PRODUCTS = [
  { slug: 'natural-mehandi-cones', name: 'Natural Mehandi Cones', category: 'Hair Care', description: 'Natural mehandi cones for traditional hair care routines.', use_text: 'Follow approved cosmetic directions; patch test first.', ingredients: 'Natural henna Lawsonia inermis.', safety: 'For external use only. Patch test before use.', size: '12 cones', price: 149.0, mrp: 224.0, image: '/images/v16/0.webp', active: true, featured: true, featured_order: 0 },
  { slug: 'mehndi-powder', name: 'Mehndi Powder', category: 'Hair Care', description: 'Finely sifted mehndi powder for hair and skin.', use_text: 'Mix with water to a paste. Apply. Rinse off.', ingredients: 'Lawsonia inermis leaf powder.', safety: 'External use. Avoid contact with eyes.', size: '100 g', price: 119.0, mrp: 179.0, image: '/images/v16/1.webp', active: true, featured: true, featured_order: 1 },
  { slug: 'indigo-powder', name: 'Indigo Powder', category: 'Hair Care', description: 'Natural indigo powder for hair colour enhancement.', use_text: 'Mix with warm water. Apply to clean damp hair.', ingredients: 'Indigofera tinctoria leaf powder.', safety: 'Patch test recommended.', size: '100 g', price: 139.0, mrp: 199.0, image: '/images/v16/2.webp', active: true, featured: true, featured_order: 2 },
  { slug: 'amla-powder', name: 'Amla Powder', category: 'Hair Care', description: 'Indian gooseberry powder for hair and scalp health.', use_text: 'Mix with water or yogurt. Apply to scalp.', ingredients: 'Emblica officinalis fruit powder.', safety: 'External use only.', size: '100 g', price: 109.0, mrp: 159.0, image: '/images/v16/3.webp', active: true, featured: true, featured_order: 3 },
  { slug: 'reetha-powder', name: 'Reetha Powder', category: 'Hair Care', description: 'Soapnut powder for gentle hair cleansing.', use_text: 'Mix to a paste. Lather and rinse.', ingredients: 'Sapindus mukorossi fruit powder.', safety: 'Avoid eyes.', size: '100 g', price: 99.0, mrp: 149.0, image: '/images/v16/4.webp', active: true, featured: true, featured_order: 4 },
  { slug: 'shikakai-powder', name: 'Shikakai Powder', category: 'Hair Care', description: 'Traditional shikakai powder for hair cleansing and conditioning.', use_text: 'Make a paste. Apply to hair and scalp.', ingredients: 'Acacia concinna pod extract.', safety: 'External use.', size: '100 g', price: 109.0, mrp: 159.0, image: '/images/v16/5.webp', active: true, featured: true, featured_order: 5 },
  { slug: 'bhringraj-powder', name: 'Bhringraj Powder', category: 'Hair Care', description: 'Bhringraj powder traditionally used in hair care routines.', use_text: 'Mix with water or carrier. Apply to scalp.', ingredients: 'Eclipta alba leaf powder.', safety: 'Patch test first.', size: '100 g', price: 119.0, mrp: 169.0, image: '/images/v16/6.webp', active: true, featured: true, featured_order: 6 },
  { slug: 'hibiscus-powder', name: 'Hibiscus Powder', category: 'Hair Care', description: 'Hibiscus powder for hair masks and packs.', use_text: 'Mix to a paste. Apply. Leave 30 min. Rinse.', ingredients: 'Hibiscus rosa-sinensis flower powder.', safety: 'External use.', size: '100 g', price: 129.0, mrp: 179.0, image: '/images/v16/7.webp', active: true, featured: true, featured_order: 7 },
  { slug: 'neem-powder', name: 'Neem Powder', category: 'Skin Care', description: 'Neem powder traditionally used in herbal cosmetic preparations.', use_text: 'Mix with water. Apply. Rinse.', ingredients: 'Azadirachta indica leaf powder.', safety: 'Patch test first.', size: '100 g', price: 129.0, mrp: 194.0, image: '/images/v16/8.webp', active: true, featured: true, featured_order: 8 },
  { slug: 'multani-mitti-powder', name: 'Multani Mitti Powder', category: 'Skin Care', description: "Fuller's earth for skin and face packs.", use_text: 'Mix with rose water to a paste.', ingredients: "Natural fuller's earth clay.", safety: 'External use only.', size: '100 g', price: 99.0, mrp: 148.0, image: '/images/v16/9.webp', active: true, featured: true, featured_order: 9 },
  { slug: 'aloe-vera-powder', name: 'Aloe Vera Powder', category: 'Skin Care', description: 'Aloe vera powder for skin care routines.', use_text: 'Mix with water or aloe gel.', ingredients: 'Aloe barbadensis leaf powder.', safety: 'Patch test first.', size: '100 g', price: 139.0, mrp: 199.0, image: '/images/v16/10.webp', active: true, featured: true, featured_order: 10 },
  { slug: 'tulsi-powder', name: 'Tulsi Powder', category: 'Wellness & Immunity', description: 'Holy basil powder for wellness routines.', use_text: 'Mix with warm water or honey.', ingredients: 'Ocimum sanctum leaf powder.', safety: 'External/internal per label.', size: '100 g', price: 119.0, mrp: 169.0, image: '/images/v16/11.webp', active: true, featured: true, featured_order: 11 },
  { slug: 'moringa-powder', name: 'Moringa Powder', category: 'Wellness & Immunity', description: 'Drumstick leaf powder for daily nutrition.', use_text: 'Add to smoothies or water.', ingredients: 'Moringa oleifera leaf powder.', safety: 'Follow label directions.', size: '100 g', price: 149.0, mrp: 209.0, image: '/images/v16/12.webp', active: true, featured: true, featured_order: 12 },
  { slug: 'ashwagandha-powder', name: 'Ashwagandha Powder', category: 'Wellness & Immunity', description: 'Ashwagandha root powder for wellness routines.', use_text: 'Mix with warm milk or water.', ingredients: 'Withania somnifera root powder.', safety: 'Consult physician if pregnant.', size: '100 g', price: 159.0, mrp: 229.0, image: '/images/v16/13.webp', active: true, featured: true, featured_order: 13 },
  { slug: 'herbal-extracts', name: 'Herbal Extracts', category: 'Herbal Extracts', description: 'Concentrated herbal extracts for personal care.', use_text: 'Use as directed on label.', ingredients: 'Various herbal extracts.', safety: 'Patch test first.', size: '50 ml', price: 199.0, mrp: 299.0, image: '/images/v16/14.webp', active: true, featured: true, featured_order: 14 },
  { slug: 'rosemary-leaves', name: 'Rosemary Leaves', category: 'Hair Care', description: 'Dried rosemary leaves for hair infusions.', use_text: 'Infuse in hot water. Cool. Apply.', ingredients: 'Rosmarinus officinalis leaves.', safety: 'External use.', size: '50 g', price: 129.0, mrp: 189.0, image: '/images/v16/15.webp', active: true, featured: true, featured_order: 15 },
  { slug: 'charcoal-face-wash-with-aloe-vera', name: 'Charcoal Face Wash with Aloe Vera', category: 'Skin Care', description: 'Activated charcoal face wash with aloe vera for deep cleansing.', use_text: 'Wet face. Apply a small amount. Rinse.', ingredients: 'Activated charcoal, aloe vera, glycerin.', safety: 'Avoid eyes. Patch test if sensitive.', size: '100 ml', price: 199.0, mrp: 299.0, image: '/images/v16/16.webp', active: true, featured: true, featured_order: 16 },
  { slug: 'hair-color-3-0-brown', name: 'Hair Color – 3.0 Brown', category: 'Hair Care', description: 'Natural brown hair colour.', use_text: 'Apply per instructions. Rinse thoroughly.', ingredients: 'Natural plant-based colour.', safety: 'Patch test 48h before use.', size: '60 g', price: 249.0, mrp: 399.0, image: '/images/v16/17.webp', active: true, featured: true, featured_order: 17 },
  { slug: 'honey-almonds-body-lotion', name: 'Honey & Almonds Body Lotion', category: 'Skin Care', description: 'Daily body moisturising with honey and almonds.', use_text: 'Apply to clean skin.', ingredients: 'Honey, sweet almond oil, glycerin.', safety: 'External use. Patch test first.', size: '300 ml', price: 299.0, mrp: 449.0, image: '/images/v16/18.webp', active: true, featured: true, featured_order: 18 },
  { slug: 'complete-hair-care-combo-5-products', name: 'Complete Hair Care Combo – 5 Products', category: 'Combos', description: 'Complete hair care kit with five herbal products.', use_text: 'Use as per individual product directions.', ingredients: 'Mehndi, Bhringraj, Shikakai, Reetha, Amla.', safety: 'External use.', size: 'Combo', price: 599.0, mrp: 899.0, image: '/images/v16/19.webp', active: true, featured: true, featured_order: 19 },
  { slug: 'rose-water-skin-toner-face-mist', name: 'Rose Water – Skin Toner & Face Mist', category: 'Skin Care', description: 'Pure rose water toner and face mist.', use_text: 'Spray or apply with cotton.', ingredients: 'Rosa damascena distillate.', safety: 'External use.', size: '100 ml', price: 149.0, mrp: 199.0, image: '/images/v16/20.webp', active: true, featured: true, featured_order: 20 },
  { slug: 'beetroot-powder', name: 'Beetroot Powder', category: 'Skin Care', description: 'Natural beetroot powder for skin care and hair colour.', use_text: 'Mix with carrier. Apply.', ingredients: 'Beta vulgaris root powder.', safety: 'External use.', size: '100 g', price: 119.0, mrp: 179.0, image: '/images/v16/21.webp', active: true, featured: true, featured_order: 21 },
  { slug: 'mulethi-powder', name: 'Mulethi Powder', category: 'Skin Care', description: 'Licorice root powder for skin brightening.', use_text: 'Mix with rose water. Apply.', ingredients: 'Glycyrrhiza glabra root powder.', safety: 'Patch test first.', size: '100 g', price: 119.0, mrp: 169.0, image: '/images/v16/22.webp', active: true, featured: true, featured_order: 22 },
  { slug: 'jamun-powder', name: 'Jamun Powder', category: 'Wellness & Immunity', description: 'Jamun seed powder for daily wellness.', use_text: 'Mix with water before meals.', ingredients: 'Syzygium cumini seed powder.', safety: 'Follow label directions.', size: '100 g', price: 109.0, mrp: 159.0, image: '/images/v16/23.webp', active: true, featured: true, featured_order: 23 },
  { slug: 'kasturi-haldi-powder', name: 'Kasturi Haldi Powder', category: 'Skin Care', description: 'Kasturi haldi for skin and hair care.', use_text: 'Mix with milk or yogurt. Apply.', ingredients: 'Curcuma aromatica rhizome powder.', safety: 'External use.', size: '100 g', price: 139.0, mrp: 199.0, image: '/images/v16/24.webp', active: true, featured: true, featured_order: 24 },
  { slug: 'sandalwood-powder', name: 'Sandalwood Powder', category: 'Skin Care', description: 'Sandalwood powder for skin packs.', use_text: 'Mix with rose water to paste.', ingredients: 'Santalum album wood powder.', safety: 'External use.', size: '100 g', price: 179.0, mrp: 259.0, image: '/images/v16/25.webp', active: true, featured: true, featured_order: 25 },
  { slug: 'orange-peel-powder', name: 'Orange Peel Powder', category: 'Skin Care', description: 'Orange peel powder for brightening skin packs.', use_text: 'Mix with yogurt or honey. Apply.', ingredients: 'Citrus sinensis peel powder.', safety: 'External use. Patch test.', size: '100 g', price: 99.0, mrp: 149.0, image: '/images/v16/26.webp', active: true, featured: true, featured_order: 26 },
  { slug: 'complete-skin-care-combo-6-products', name: 'Complete Skin Care Combo – 6 Products', category: 'Combos', description: 'Complete skin care kit with six herbal products.', use_text: 'Use as per individual product directions.', ingredients: 'Neem, Multani Mitti, Rose Water, Beetroot, Aloe Vera, Orange Peel.', safety: 'External use.', size: 'Combo', price: 799.0, mrp: 1199.0, image: '/images/v16/27.webp', active: true, featured: true, featured_order: 27 },
]

const BANNERS = [
  { title: 'Mixed Products', subtitle: 'Discover the COLEUS herbal collection', image: '/images/v16/hero/mixed-products.webp', link: '/products', link_text: 'Shop Now', active: true, sort_order: 0 },
  { title: 'Hair Care', subtitle: 'Natural herbs for beautiful hair', image: '/images/v16/hero/hair-care.webp', link: '/products?category=Hair+Care', link_text: 'Explore', active: true, sort_order: 1 },
  { title: 'Skin Care', subtitle: 'Gentle herbal skin care', image: '/images/v16/hero/skin-care.webp', link: '/products?category=Skin+Care', link_text: 'Explore', active: true, sort_order: 2 },
  { title: 'Wellness & Immunity', subtitle: 'Boost your daily wellness', image: '/images/v16/hero/wellness.webp', link: '/products?category=Wellness+%26+Immunity', link_text: 'Explore', active: true, sort_order: 3 },
  { title: 'Raw Herbs', subtitle: 'Pure single-herb powders', image: '/images/v16/hero/raw-herbs.webp', link: '/products?category=Raw+Herbs', link_text: 'Explore', active: true, sort_order: 4 },
  { title: 'Combos', subtitle: 'Curated gift sets and combos', image: '/images/v16/hero/combos.webp', link: '/products?category=Combos', link_text: 'Shop Combos', active: true, sort_order: 5 },
  { title: 'B2B & Export', subtitle: 'Wholesale pricing and export enquiries', image: '/images/v16/hero/b2b.webp', link: '/b2b-enquiry', link_text: 'Get a Quote', active: true, sort_order: 6 },
  { title: 'New Arrivals', subtitle: 'Latest additions to our range', image: '/images/v16/hero/new-arrivals.webp', link: '/products', link_text: 'View All', active: true, sort_order: 7 },
]

const SETTINGS = [
  { key: 'cod_enabled', value: false },
  { key: 'cod_min_amount', value: 0 },
  { key: 'cod_max_amount', value: 5000 },
  { key: 'cod_charge', value: 0 },
  { key: 'cod_pincode_whitelist', value: [] },
  { key: 'free_shipping_threshold', value: 999 },
  { key: 'shipping_charge', value: 0 },
  { key: 'site_maintenance', value: false },
  { key: 'razorpay_test_mode', value: true },
  { key: 'gstin', value: '' },
  { key: 'company_name', value: 'COLEUS HERBS PRIVATE LIMITED' },
  { key: 'company_address', value: '#8, 10th Cross, Kanaka Nagar, Post - RT Nagar, Bangalore-560032' },
]
