const http = require('http')
const path = require('path')
const fs = require('fs')

const BASE = process.env.BASE_URL || 'http://localhost:3000'

function httpGet(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = ''
      res.on('data', (chunk) => (data += chunk))
      res.on('end', () => resolve({ status: res.statusCode, body: data }))
    }).on('error', reject)
  })
}

async function run() {
  const slugs = [
    'natural-mehandi-cones', 'mehndi-powder', 'indigo-powder', 'amla-powder',
    'reetha-powder', 'shikakai-powder', 'bhringraj-powder', 'hibiscus-powder',
    'neem-powder', 'multani-mitti-powder', 'aloe-vera-powder', 'tulsi-powder',
    'moringa-powder', 'ashwagandha-powder', 'herbal-extracts', 'rosemary-leaves',
    'charcoal-face-wash-with-aloe-vera', 'hair-color-3-0-brown', 'honey-almonds-body-lotion',
    'complete-hair-care-combo-5-products', 'rose-water-skin-toner-face-mist',
    'beetroot-powder', 'mulethi-powder', 'jamun-powder', 'kasturi-haldi-powder',
    'sandalwood-powder', 'orange-peel-powder', 'complete-skin-care-combo-6-products',
  ]

  const results = { productUrls: [], ordersApi: null, homepageChecks: null }

  for (const slug of slugs) {
    const res = await httpGet(`${BASE}/products/${slug}`)
    results.productUrls.push({ slug, status: res.status })
  }

  const ordersRes = await httpGet(`${BASE}/api/orders`)
  results.ordersApi = { status: ordersRes.status, body: ordersRes.body.slice(0, 200) }

  console.log(JSON.stringify(results, null, 2))
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
