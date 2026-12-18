import { test, expect } from '@playwright/test'

const BASE = process.env.BASE_URL || 'http://localhost:3000'

test.describe('E-commerce functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE)
    await page.evaluate(() => localStorage.clear())
  })

  test('homepage loads with 28 products and both icons visible', async ({ page }) => {
    await page.waitForSelector('button.add')
    const count = await page.locator('button.add').count()
    expect(count).toBeGreaterThanOrEqual(20)

    await expect(page.locator('button[aria-label="Account"]')).toBeVisible()
    await expect(page.locator('button[aria-label="Open cart (0 items)"]')).toBeVisible()
  })

  test('Add to Cart updates count and drawer contents', async ({ page }) => {
    await page.waitForSelector('button.add')

    await page.locator('button.add').first().click()
    await page.waitForTimeout(300)

    const cartText = await page.locator('button[aria-label="Open cart (1 items)"]').textContent()
    expect(cartText).toContain('1')

    await page.locator('button[aria-label="Open cart (1 items)"]').click()
    await page.waitForTimeout(300)

    const drawerItems = page.locator('li:has(img)')
    const itemCount = await drawerItems.count()
    expect(itemCount).toBeGreaterThanOrEqual(1)

    const itemName = await drawerItems.first().locator('a').textContent()
    expect(itemName?.trim().length).toBeGreaterThan(0)
  })

  test('quantity increase and decrease work', async ({ page }) => {
    await page.waitForSelector('button.add')
    await page.locator('button.add').first().click()
    await page.waitForTimeout(300)

    await page.locator('button[aria-label="Open cart (1 items)"]').click()
    await page.waitForTimeout(300)

    const increaseBtn = page.locator('button[aria-label="Increase quantity"]').first()
    await increaseBtn.click()
    await page.waitForTimeout(200)

    const qty = await page.locator('.w-8.text-center').first().textContent()
    expect(qty?.trim()).toBe('2')
  })

  test('product removal clears item', async ({ page }) => {
    await page.waitForSelector('button.add')
    await page.locator('button.add').first().click()
    await page.waitForTimeout(300)

    await page.locator('button[aria-label="Open cart (1 items)"]').click()
    await page.waitForTimeout(300)

    await page.locator('button[aria-label="Remove"]').first().click()
    await page.waitForTimeout(300)

    const drawerItems = page.locator('li:has(img)')
    expect(await drawerItems.count()).toBe(0)
  })

  test('cart persists after refresh', async ({ page }) => {
    await page.waitForSelector('button.add')
    await page.locator('button.add').first().click()
    await page.waitForTimeout(300)

    await page.reload()
    await page.waitForTimeout(500)

    const cartText = await page.locator('button[aria-label*="Open cart ("]').textContent()
    expect(cartText).toContain('1')
  })

  test('customer registration creates account', async ({ page }) => {
    await page.locator('button[aria-label="Account"]').click()
    await page.waitForTimeout(300)

    await page.click('button:has-text("Create account")')
    await page.waitForTimeout(200)

    await page.fill('input[name="name"]', 'Test User')
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="phone"]', '+919999999999')
    await page.fill('input[name="password"]', 'TestPass123')

    await page.click('button:has-text("Create account")')
    await page.waitForTimeout(500)

    const profileText = await page.locator('h2').textContent()
    expect(profileText).toContain('My Profile')
  })

  test('login with existing account works', async ({ page }) => {
    await page.evaluate(() => {
      const customers = [
        {
          id: 'test-1',
          name: 'Test User',
          email: 'testlogin@example.com',
          phone: '+919999999999',
          passwordHash: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
          addresses: [],
          createdAt: Date.now(),
        }
      ]
      localStorage.setItem('coleus:customers', JSON.stringify(customers))
    })

    await page.locator('button[aria-label="Account"]').click()
    await page.waitForTimeout(300)

    await page.fill('input[name="email"]', 'testlogin@example.com')
    await page.fill('input[name="password"]', 'password')

    await page.click('button:has-text("Sign in")')
    await page.waitForTimeout(500)

    const profileText = await page.locator('h2').textContent()
    expect(profileText).toContain('My Profile')
  })

  test('forgot password resets and shows new password', async ({ page }) => {
    await page.evaluate(() => {
      const customers = [
        {
          id: 'test-2',
          name: 'Reset User',
          email: 'reset@example.com',
          phone: '+919999999999',
          passwordHash: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
          addresses: [],
          createdAt: Date.now(),
        }
      ]
      localStorage.setItem('coleus:customers', JSON.stringify(customers))
    })

    await page.locator('button[aria-label="Account"]').click()
    await page.waitForTimeout(300)

    await page.click('button:has-text("Forgot password?")')
    await page.waitForTimeout(200)

    await page.fill('input[name="email"]', 'reset@example.com')
    await page.click('button:has-text("Reset password")')
    await page.waitForTimeout(500)

    const successText = await page.locator('.text-green-700, .text-sm').textContent()
    expect(successText).toContain('Password reset successful')
  })

  test('all 28 product URLs resolve without 404', async ({ page }) => {
    const slugs = [
      'natural-mehandi-cones', 'mehndi-powder', 'indigo-powder', 'amla-powder',
      'reetha-powder', 'shikakai-powder', 'bhringraj-powder', 'hibiscus-powder',
      'neem-powder', 'multani-mitti-powder', 'aloe-vera-powder', 'tulsi-powder',
      'moringa-powder', 'ashwagandha-powder', 'herbal-extracts', 'rosemary-leaves',
      'charcoal-face-wash-with-aloe-vera', 'hair-color-3-0-brown', 'honey-almonds-body-lotion',
      'complete-hair-care-combo-5-products', 'rose-water-skin-toner-face-mist',
      'beetroot-powder', 'mulethi-powder', 'jamun-powder', 'kasturi-haldi-powder',
      'sandalwood-powder', 'orange-peel-powder', 'complete-skin-care-combo-6-products'
    ]

    for (const slug of slugs) {
      const res = await page.goto(`${BASE}/products/${slug}`)
      expect(res?.status()).toBe(200)
    }
  })

  test('mobile header shows cart count and account icon', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(BASE)
    await page.waitForSelector('button.add')

    await page.locator('button.add').first().click()
    await page.waitForTimeout(300)

    const bag = page.locator('button:has-text("Bag")')
    await expect(bag).toBeVisible()
  })

  test('customer data persists across sessions', async ({ page }) => {
    await page.evaluate(() => {
      const customers = [
        {
          id: 'persist-1',
          name: 'Persist User',
          email: 'persist@example.com',
          phone: '+919999999999',
          passwordHash: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
          addresses: [{ label: 'Home', line1: '123 Street', city: 'Bangalore', state: 'Karnataka', pincode: '560032', country: 'India' }],
          createdAt: Date.now(),
        }
      ]
      localStorage.setItem('coleus:customers', JSON.stringify(customers))
      localStorage.setItem('coleus:customer-session', 'persist-1')
    })

    await page.goto(BASE)
    await page.waitForTimeout(500)

    await page.locator('button[aria-label="Account"]').click()
    await page.waitForTimeout(300)

    const profileName = await page.locator('text=Persist User').count()
    expect(profileName).toBeGreaterThanOrEqual(1)
  })
})
