# COLEUS HERBS — Premium E-Commerce: Technical Audit, Architecture & Implementation Plan

**Date:** 2026-12-16
**Prepared on:** `ecommerce/dev` (created from live tip `c4e1666` = `PRE_ECOMMERCE_BACKUP`).
**Production `main` untouched.** All work here ships to a separate Vercel preview/staging URL; nothing deploys to coleusherbs.com without your written approval at each gate.
**Companion docs:** `ecommerce-phase1-audit-and-rollback-plan.md` (original audit + rollback policy), `upgrade-audit-and-plan.md` (competitor/design benchmark), `reviews-setup-checklist.md` (the review system that B2C reuses for its "Customer Reviews").

---

## 1. Technical audit of the existing site (what we're building on)

| Area | Current state | E-commerce implication |
|---|---|---|
| Framework | Next.js 14 App Router + TS + Tailwind, SSG | Server components + route handlers can be added without a rewrite. `generateStaticParams` already generates ~37 routes. |
| Hosting | Vercel, auto-deploys `main` | Supports serverless functions + external Postgres + edge/Node runtimes — enough for cart, checkout, auth, admin. |
| Database | **None.** Product/company data are TS constants (`src/lib/products.ts`, `src/lib/company.ts`). | Orders, customers, inventory, wholesale accounts, coupons **need a new data layer** (Postgres). This is added on the dev branch with reversible migrations — never touches the live marketing site's data. |
| Payments | None. Enquiry forms are client-simulated (no persistence). | Needs Razorpay (or similar) + webhook verification. |
| Auth | None. | Needs secure auth + role-based access (retail / wholesale / admin). |
| SEO | Strong: per-page canonicals, `sitemap.ts`, `robots.ts`, Organization/WebSite/Product JSON-LD, GSC file `public/googleb412ac8fb1e10562.html`. | **Must preserve** (standing constraint). E-commerce adds product/offers/aggregate-rating schema; no existing routes removed without a migration plan. |
| Reviews | Merged into `ecommerce/dev` (commit `e480ed5`): real `/api/reviews` route handlers + Upstash Redis + admin approval + AI polish, genuine-only. | **Proves the serverless + external-DB pattern works on this exact Vercel setup** — the commerce API layer (cart/checkout/orders) follows the same, already-proven pattern. B2C "Customer Reviews" on PDP reuses this store directly. |
| Privacy rule | Private phone `+91 92522 67607` must stay unpublished everywhere incl. structured data. | Checkout/account/address forms must not leak it; keep the existing rule. |

**Conclusion:** the site is a well-built static marketing + catalog platform. The e-commerce program is best executed by **extending this exact Next.js app**, not by swapping platforms (see §2).

---

## 2. Recommended architecture

### 2.1 Platform decision (the one call that changes everything)

You asked to *"prefer WordPress + WooCommerce if compatible."* It is **not** compatible with the current setup in a low-risk way:

- The live site is a **Vercel-hosted Next.js SSG app** with a large, working SEO investment (GSC verification file, per-page canonicals, Product/Offer JSON-LD, sitemap) and a clean rollback policy (git tag → Vercel redeploy of `main`).
- WordPress + WooCommerce is **PHP/MySQL** and needs different hosting (not Vercel). Adopting it means **abandoning the current codebase and re-hosting**, which (a) risks the standing "never break the live site / always keep a rollback" constraint, and (b) discards the existing SEO, product data, images and the in-flight reviews feature.

**Recommendation: extend the existing Next.js 14 app into a full e-commerce platform.** This is lower-risk, faster, preserves every SEO/rollback invariant you've set, and Vercel already supports the runtime features we need. I've built the foundation exactly this way (dev branch + preview + backup). If you still want WordPress+WooCommerce, I'll instead produce a **migration plan** (hosting, DB schema, SEO redirect map to protect rankings, content/asset migration) — but that is a different, heavier program.

*(A third option — a headless commerce engine like Medusa/Shopify Hydrogen — is possible but adds a separate system to maintain; I don't recommend it for a brand this size where the marketing site already exists.)*

### 2.2 Target architecture (Next.js extension)

```
                       ┌────────────────────────────────────────────┐
                       │            Vercel (preview/staging)          │
  Browser  ──►  Next.js App Router (marketing + storefront + admin)
   │             ├─ Server Components: catalog, PDP, cart SSR        │
   │             ├─ Route Handlers (API): /api/cart /checkout /auth   │
   │             │     /api/wholesale /api/admin …                   │
   │             ├─ Admin dashboard (role-gated, /admin)              │
   │             │                                                    │
   │             ▼                                                    │
   │   ┌──────────────────┐   ┌──────────────────┐   ┌─────────────┐ │
   │   │  Postgres (DB)    │   │  Redis (Upstash) │   │   Auth /    │ │
   │   │  orders, customers│   │  session, cache, │   │  JWT/cookie │ │
   │   │  inventory, price │   │  rate-limit, cart│   │  sessions  │ │
   │   │  wholesale, coup. │   │  queue jobs      │   │  roles     │ │
   │   └──────────────────┘   └──────────────────┘   └─────────────┘ │
   │                                                                  │
   │   Webhooks ◄─────  Razorpay (payments) · Shiprocket (shipping)   │
   └──────────────────────────────────────────────────────────────────┘
```

**Data model (new Postgres schema, added on dev branch, reversible):**
- `customers` (retail) · `wholesale_accounts` (business + GST + status/approval, MOQ tier)
- `addresses` (pincodess, per customer) · `cart_items` / `carts`
- `products` (synced from the existing TS catalog as the source of truth, or migrated to DB with TS as seed)
- `orders` · `order_items` · `payments` (gateway refs, webhook state) · `shippaments` (courier, tracking no., status)
- `coupons` · `wishlist_items` · `recently_viewed` (per customer, server-stored)
- `reviews` (from the reviews feature) · `enquiries` (B2B/export/private-label)
- `admin_users` (roles: superadmin / support / ops)

**Pricing model:** one price list, **role-aware**. Retail customers see retail MRP/selling price. An approved wholesale account sees its tier price + MOQ. B2B-only/extracts stay enquiry-only (no public Offer — existing rule preserved).

### 2.3 Reuse, don't rebuild
- **Catalog + PDP:** extend `src/lib/products.ts` → server-side; keep `product.image`/gallery/botanical/Offer JSON-LD.
- **Reviews:** adopt the `feature/customer-reviews` store (Upstash) so PDP "Customer Reviews" + homepage section work with a real, admin-approved, genuine-only system (matches your "no fake reviews" rule).
- **Admin approval pattern:** the reviews admin console (`/admin/reviews`, env-secret gated) is the template for wholesale-account approvals, coupon management, etc.
- **Brand/theme:** keep Inter + Playfair Display, the green `primary`/`nature` palettes; add **Ivory/cream + a gold accent** for the "luxury botanical" feel you asked for (see §3). Preserve all existing routes/SEO.

---

## 3. Premium UI/UX system (original to COLEUS, not a PIORA copy)

- **Design language:** "Luxury Botanical" — Deep Forest Green (base) · Ivory/Cream (canvas) · Elegant Gold accent (hairline borders, badges, CTAs) · premium serif display (Playfair Display) + Inter body · generous whitespace · single focused CTA per section.
- **Imagery:** the real COLEUS product photography (the studio renders you supplied — e.g. the charcoal face-wash sheet) become the hero + PDP + category art, in one cohesive light/background language.
- **Layout system (homepage, top→bottom):** Announcement bar → sticky Header + Mega Menu → Hero banner → Shop by Category → Best Sellers → New Arrivals → Featured Collections → Why Choose COLEUS → Quality & Certifications (genuine/verified only) → Wholesale (B2B) → Private Label Manufacturing → Export Enquiry → Customer Reviews (real, approved) → Instagram → Newsletter → Premium Footer.
- **Component inventory (new):** `AnnouncementBar`, `MegaMenu` (category + collection + quick-links panels), `ShopByCategory`, `ProductCard` (variant-aware), `ProductGrid` + `FilterSidebar` (category, price, pack size, stock, rating), `SortBar`, `WishlistButton`, `CartDrawer` (sticky), `QuickView`, `ProductFilters` (client state + URL sync for deep-linkable SEO).

---

## 4. Feature build-out (mapped to your spec)

| # | Spec item | Where it lands | Notes / honest status |
|---|---|---|---|
| B2C | Shop, categories, search, filters, sort, PDP, variants, pack sizes, MRP/selling, discount labels, stock, add-to-cart, buy-now, wishlist, reviews, related, recently-viewed | Storefront + PDP | Fully buildable now (no external creds). |
| B2B | Wholesale registration (business+GST), verification, admin approval, wholesale login, tier pricing, MOQ, bulk ordering, quantity pricing, bulk enquiry, custom quote, repeat orders, order history, distributor + export + private-label enquiry | `/wholesale` portal + admin | Registration + approval + tier pricing buildable now; live "custom quote" uses the enquiry store. |
| Checkout | Cart, address, pincode validation, shipping charges, order summary, coupons, GST calc, UPI (GPay/PhonePe), cards, netbanking, COD, order confirmation | `/checkout` + Razorpay | **Needs Razorpay keys** to be real. No fake "payment success" — sandbox until you approve go-live. |
| Shipping | Shiprocket (or courier) rates, courier select, booking, tracking no., order tracking, labels, returns | `/track` + Shiprocket API | **Needs Shiprocket creds** for automated booking; pincode rate table + manual tracking can ship first. |
| Account | Profile, orders, track, saved addresses, wishlist, invoice download, returns, repeat orders | `/account` | Standard; invoice PDF from order+GST. |
| Admin | Sales analytics, revenue, orders, retail/wholesale, product/category/inventory/customer mgmt, wholesale approvals, pricing, payments, shipping, coupons, reports, reviews, enquiries | `/admin` (role-gated) | Reuses the env-secret admin pattern; dashboard over the new DB. |
| SEO/Marketing | SEO URLs, meta, product schema, org schema, sitemap, robots, GA, GSC, Meta Pixel, WhatsApp, newsletter, abandoned-cart | Global + config | Preserve GSC file + existing schema; add Product/Offer/AggregateRating + `ItemList`. GA + Meta Pixel are **your ad/property IDs** to supply. |

---

## 5. Credentials & business inputs I need from you (I will NOT fake these)

Per your instruction to flag missing integrations rather than pretend:

| Needed | Why | Status |
|---|---|---|
| **Razorpay** account + Key ID/Secret (test first) | Real UPI/card/netbanking/COD + webhooks | 🔴 required for live checkout |
| **Shiprocket** (or chosen courier) API keys | Automated booking + tracking | 🔴 required for auto-shipping (rate table can ship first) |
| **Postgres** instance (or I provision Vercel Postgres/Neon) | Orders/customers/inventory | 🟡 I can provision on dev; you confirm |
| **GSTIN + business + bank/payout details** | GST on invoices, COD remit, Razorpay settlement | 🔴 required for real invoicing/payouts |
| **Google Analytics + Meta Pixel IDs** | Marketing/analytics | 🟡 optional at build, plug in later |
| Business rules | MOQ tiers, which items are B2C-buyable vs B2B-only, shipping zones/charges, COD limit, coupon policy | 🟡 I'll draft defaults for your sign-off |

**What I can start immediately (zero external credentials):** premium design system, homepage, catalog/PDP/filters/search, cart, wishlist, B2B registration+approval+portal, admin scaffolding, DB schema + migrations, SEO schema, and a **sandbox-gated checkout** (Razorpay test-mode, no fake success). The only things that stay "identified, not wired" until you supply keys are: live Razorpay, automated Shiprocket booking, and GA/Meta Pixel.

---

## 6. Phased implementation plan (your 10 phases → concrete gates)

All phases build on `ecommerce/dev` → **Vercel preview** → you review → I commit a checkpoint tag → next phase. **Production `main` only moves at your explicit per-gate approval.** `PRE_ECOMMERCE_BACKUP` + the original backups remain the permanent rollback.

- **Phase 1 — Analyze** ✅ (this doc + the two existing audit docs).
- **Phase 2 — Architecture & sitemap** ✅ (this doc §2–4; sitemap/URL map finalized below).
- **Phase 3 — Premium UI/UX design** → design system + homepage composition on the preview for your sign-off.
- **Phase 4 — Responsive homepage** (all 17 sections, luxury botanical theme).
- **Phase 5 — Catalogue + PDP** (search, filters, sort, variants, pack sizes, reviews, related/recently-viewed, enriched schema).
- **Phase 6 — B2C shopping + checkout** (cart, address, pincode, shipping, coupons, GST, Razorpay sandbox → live at go-live).
- **Phase 7 — B2B wholesale portal** (registration, GST, approval, tier pricing, MOQ, bulk, enquiries).
- **Phase 8 — Admin dashboard** (analytics, catalog/inventory, wholesale approvals, pricing, payments, shipping, coupons, reviews, enquiries).
- **Phase 9 — Payment + shipping gateways** (Razorpay live + Shiprocket booking/tracking, once you supply keys).
- **Phase 10 — Security/perf/mobile/checkout QA** (auth, webhook signature verification, input validation, rate limits, image optimization, Lighthouse, E2E checkout test, then **go-live approval**).

### Sitemap / URL map (new routes; existing SEO URLs preserved)
```
/ (homepage, premium)
/shop            (B2C catalogue + filters + search)
/products/[slug] (PDP, enriched; existing)
/cart            (cart + drawer)
/checkout        (address, pincode, shipping, coupons, GST, payment)
/order/[id]      (confirmation)
/track           (order tracking)
/account/*        (profile, orders, addresses, wishlist, invoices, returns, repeat)
/wholesale        (public: benefits + register)
/wholesale/login (wholesale login)
/wholesale/dashboard (approved: tier pricing, bulk, quotes, history)
/admin/*          (role-gated dashboard)
(existing: /about /quality /manufacturing /why-us /b2b-enquiry /export /contact /blog /shipping /returns /terms /privacy-policy /reviews)
```
All new routes get canonicals + sitemap entries; existing routes unchanged → no ranking loss.

---

## 7. Security, performance, rollback (non-negotiables, preserved)

- **Auth:** real session/JWT auth, role-based (retail / wholesale / admin), hashed passwords, no secrets in `NEXT_PUBLIC_*`.
- **Payments:** Razorpay **webhook signature verification** on every callback; idempotent order-state transitions; no trust in client "paid".
- **Data security:** Postgres least-privilege creds server-side only; parameterized queries; rate limiting on auth/checkout/reviews; input validation (zod).
- **Performance:** `next/image` optimization, static catalog, edge-cacheable PDP, code-split admin, image pre-cue; target Lighthouse 90+ on mobile.
- **Rollback:** `main` never touched without your written approval; `git reset --hard PRE_ECOMMERCE_BACKUP && git push origin main` restores the original marketing site instantly. E-comm data layer is separate and reversible; a rollback of site code never wipes customer/order data.
- **Privacy:** the private phone number stays unpublished everywhere incl. structured data; no invented certifications/claims (quality/cert section shows **verified** certs only — you must confirm which are real).

---

## 8. Open decisions (blocking, for you)
1. **Platform:** extend existing Next.js app (recommended) vs. WordPress+WooCommerce (migration plan) vs. headless engine.
2. **Credentials:** which of Razorpay / Shiprocket / Postgres / GSTIN / GA+Pixel can you provide now?
3. **Scope for this pass:** build the no-credential phases now (design + catalog + cart + B2B portal + admin scaffolding + sandbox checkout) and layer in live payments/shipping when keys arrive — vs. wait for all keys before starting.

> Nothing above is deployed. The next step is to start **Phase 3 (design system + homepage)** on `ecommerce/dev` for your preview sign-off. I'll do that as soon as you confirm the platform + credentials scope.
```
