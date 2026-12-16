# COLEUS HERBS — Premium Website Upgrade & Competitor Benchmark
### Phase 1 Report: Audit, Competitor Comparison & Improvement Plans

Official site: https://www.coleusherbs.com/
Competitor benchmark: https://www.pioraofficial.in/
Repo: kinjaassociates-sys/coleus-herbs-website · Hosting: Vercel
Scope note: This report is **read-only analysis + proposals**. No site code has been
modified. Nothing will be deployed until you approve the design.

---

## 0) Competitor Benchmark — PIORA Official (design/presentation only)

What PIORA does well (to learn from, not to copy):
- **Minimalist premium aesthetic** — very clean typography (Lexend display / Inter
  body), generous whitespace, strong single-accent color system on a dark or
  neutral base. Reads as a "brand house", not a catalogue.
- **Product-first storytelling** — hero and category pages lead with the product
  and its purpose, with concise, confident copy.
- **Trust architecture** — brand story, quality/certification signals, and clear
  "about the maker" framing that build credibility for a consumer-facing brand.
- **Consistent imagery** — cohesive photography system (one lighting/background
  language) so the whole site feels like one brand.
- **Single focused CTA per screen** — clear, unambiguous next step (shop /
  enquire / learn), repeated predictably.

What we will NOT do: no copying of PIORA branding, palette, imagery, copy, or
code. COLEUS keeps its own green/natural herbal identity and logo. We only adopt
the *principles*: premium minimalism, whitespace, trust-building, product
storytelling, focused CTAs.

> Note: PIORA's storefront is a fully client-rendered app; its public HTML is a
> thin shell, so benchmarking is based on its design language and structure,
> not a page-by-page content copy.

---

## 1) Existing Website — Full Audit

### 1.1 Structure & navigation
- Pages: Home, About, Products (index + 18 detail pages), Quality, Manufacturing,
  Why-Us, B2B Enquiry, Export, Contact, Blog, Privacy, Terms, Shipping, Returns.
- Navbar: Home / About / Products / Quality / B2B Enquiry / Contact + "Enquire Now"
  CTA. Mobile menu collapses to a hamburger.
- **Issue:** No "Export", "Manufacturing", "Why Us", "Blogs" in the top nav —
  they exist but are only reachable from footer/CTAs. Weakens discoverability.
- **Issue:** Logo container is `w-36 h-36` (a 144px box) inside a 64–80px navbar —
  oversized wrapper that can cause vertical whitespace / misalignment.

### 1.2 Critical image/branding gaps (highest priority)
| Finding | Location | Impact |
|---|---|---|
| **Product detail pages show a big EMOJI, not the product photo.** `product.image` and the imported `ProductImage` component are **unused**; the detail card renders `<span className="text-[120px]">{product.icon}</span>`. | `products/[slug]/page.tsx:159-163,258-261` | **Major credibility gap** — visitors expect the real product. Real photos already exist in `public/images/products/`. |
| **Broken image references** — `og-image.jpg` referenced by layout (OG + Twitter) but **file does not exist** → social/LinkedIn/sharing cards show a broken image. | `layout.tsx:55,64` | SEO/social sharing broken. |
| **Broken image references** — `hero-bg.jpg`, `nature-bg.jpg` referenced in tailwind `backgroundImage` but files missing. | `tailwind.config.js` | Unused/dead CSS referencing absent files. |
| **Missing marketplace logos** — `/images/marketplaces/*.svg` referenced; folder does not exist. Section shows text-only placeholder + "Coming Soon". | `MarketplaceAvailability.tsx` | Looks unfinished. |
| **Empty `public/icons/`** — favicon / apple-touch-icon referenced but folder is empty. | `layout.tsx:68-71` | No browser tab icon; minor polish + brand. |
| Inconsistent product image formats/sizes: 554×554, 447×447 JPEGs mixed with 1024×1024 WEBP (mislabeled as `.jpg`), 1200×1600 & 864×1152. | `public/images/products/` | Uneven grid density + some `.jpg` are actually WEBP (works, but misleading names). |

### 1.3 Homepage
- Sections present: Hero → MarketplaceAvailability → CertificationLogos →
  InstagramFeed → CTASection.
- **Missing from homepage (vs your Phase 2 list):** clear company intro, featured
  products, product-category presentation, "Why Choose Us", genuine quality/
  manufacturing info, dedicated B2B & export enquiry blocks.
- `FeaturedProducts` and `WhyChooseUs` components **exist but are not used** on
  the homepage (dead code) — they were likely intended for exactly this.
- Hero is a strong full-width cream section (recently finalized) — keep it.

### 1.4 Quality / manufacturing / credibility
- **Unverified certification claims (must be corrected for trust/accuracy):**
  - Quality page says **"FSSAI, ISO, HACCP, GMP, and organic certifications"** —
    none of these are documented anywhere in the repo. Per your rules, do not
    publish unverified certifications. → Replace with a neutral "quality
    process" framing unless you supply verified certs.
  - Why-Us "Consistent Quality Standards", Export "Quality Compliance … proper
    lab testing and certification" — soft claims, OK as process language but
    should not imply specific standards we can't prove.
- `public/images/certifications/` has `cert-1/2/3.png` and `public/images/logos/`
  has `certifications-1/2.png` — need your confirmation of which are real
  certificates vs placeholder graphics before we showcase them.

### 1.5 Forms & conversion
- **Enquiry form is SIMULATED** — `EnquiryForm` just waits 1.5s and shows a
  "success". No API route, no email, no backend. Visitors submit → nothing
  reaches you. This is the biggest conversion leak.
  - There is **no `src/app/api` route** and no email service wired.
- Good: B2B/Export pages already expose "Bulk / Private Label / Distributor /
  Delivery" service cards. WhatsApp float + nav CTA are well placed.
- Country list in form is short (IN, US, UK, AE, SA, Other) — fine, but
  "Other" free-text is better for export.

### 1.6 SEO & technical
- **Strong points (keep):** per-page self-canonicals, `sitemap.ts`, `robots.txt`
  (with `Host` + `Sitemap`), Organization + WebSite JSON-LD in layout, Product +
  Breadcrumb JSON-LD on product pages, GSC verification file
  (`public/googleb412ac8fb1e10562.html`) present — **must preserve**.
- **Issues:**
  - Broken OG image (see 1.2) → `og:image` returns 404 on share.
  - Product JSON-LD has **no `image`, `additionalProperty` (botanical name,
    packaging)** — thin schema. (No Offer/price — correct, per your rule; keep
    it that way.)
  - Product detail pages still render the emoji instead of the real image —
    `Image` without a proper `src` undermines image SEO/alt value.
  - No visible Core-Web-Vitals concern, but emoji-based product visuals and
    mixed WEBP-in-JPEG names hurt image quality perception.
  - `next/image` `remotePatterns` allows `**` (any host) — broad; fine for
    now, tighten later.

### 1.7 Mobile / desktop
- Layouts are responsive (Tailwind breakpoints, mobile nav, swipe slider).
- The oversized logo box (1.1) is the main responsive misalignment risk.
- Product-detail emoji block scales fine but looks unbranded on mobile too.

---

## 2) Proposed Homepage Design (premium, keeping COLEUS identity)

Target structure (top → bottom), all using **genuine, verifiable** content only:

1. **Hero (keep existing finalized cream full-width design)** — headline,
   sub-line, 3 CTAs (Explore Products / Contact / Get a Quote).
2. **Brand intro strip** — 2-line "who we are": COLEUS HERBS PRIVATE LIMITED,
   manufacturer & exporter of herbal ingredients; trust line (B2B / wholesale /
   export, pan-India & international). *No invented stats.*
3. **Product categories** — clean category tiles (Herbal Powders, Ayurvedic
   Herbs, Hair Care, Clays, Skincare/Personal Care, Extracts) linking to
   `/products` filtered view or `/products`.
4. **Featured products** — a curated 6-item premium grid using **real product
   photos** (reuse `FeaturedProducts`, fix to use `product.image`).
5. **Why Choose COLEUS** — 5–6 credibility cards (Natural sourcing, Quality
   process, B2B/Wholesale, Private Label, Export/Documentation, Reliable
   delivery). Reuse `WhyChooseUs`, tighten copy to verifiable claims.
6. **Quality & Manufacturing** — genuine process overview (sourcing →
   processing → packaging → QA) + the verified **Sojat / Pali manufacturing &
   GI-tag heritage** (already built) referenced from homepage, not only About.
7. **Trust band** — only **verified** trust signals (your actual certifications
   once you confirm; otherwise "Genuine manufacturer · In-house processing ·
   B2B & export ready").
8. **Instagram feed (genuine embeds)** — already built with official `/embed/`
   tiles + 414 followers; keep.
9. **B2B / Export enquiry** — clear "Request a Bulk Quote / Become a Distributor
   / Private Label / Export" CTAs routing to `/b2b-enquiry` and `/export`
   (no pricing, no cart).
10. **Footer (professional)** — keep existing 4-column footer; ensure social
    links are the verified ones (Instagram now points to `@coleus_herbs`).

Design system: keep Inter + Playfair Display, the green `primary` + warm `nature`
palettes. Borrow from PIORA only *principles* — more whitespace, tighter
typography scale, one accent emphasis per section, cohesive photography.

---

## 3) Product Page Improvement Plan (all 18 pages, consistent)

Per product, add/verify (genuine data only; flag anything you must supply):
- **Real product photograph** (replace the emoji block) — images already exist
  for all 18 in `public/images/products/`.
- Product name (keep) + concise accurate description (keep existing, trim).
- **Botanical name** — add a verified field (e.g., Neem = *Azadirachta
  indica*, Amla = *Phyllanthus emblica*, Moringa = *Moringa oleifera*,
  Shikakai = *Acacia concinna*, etc.). **You confirm the exact list** so we
  don't mislabel; I'll add `botanicalName` to the schema.
- **Ingredients / composition** — only where you verify; else "Primary
  ingredient: X" from the existing data.
- Applications & uses (already present — keep).
- **Packaging sizes** (already present — keep; do not invent new sizes).
- **Storage / handling** — add only where you provide guidance; else omit.
- **B2B & bulk CTA** — keep the existing Enquire Now + WhatsApp→`/b2b-enquiry`.
- **Related products** (already present — keep).
- Do NOT invent: prices, weights beyond listed sizes, certs, health claims,
  reviews. Keep product JSON-LD without Offer/price (per your rule).

---

## 4) Original Product Images Plan (Phase 4)
- Map each `product.image` to the correct original COLEUS photo you supply;
  swap in your originals, keep official logo/packaging untouched.
- Standardize: same aspect ratio + lighting/background language (PIORA-style
  consistency), export as optimized WEBP (quality 80–85), correct `.webp`
  extensions, meaningful `alt` = product name + category.
- Remove generic/stock/emoji visuals on product detail pages.
- Keep a before/after backup (we already have git tags + bundle from the last
  task — I'll make a fresh tag before image work too).

---

## 5) Technical Implementation Plan
- **No URL changes** (keep all existing routes/SEO content).
- Add `botanicalName`, optional `ingredients`, optional `storage` to
  `Product` type (optional so nothing breaks until you fill them).
- Fix product detail page to render the real image via `next/image` with alt.
- Enrich Product JSON-LD: `image`, `additionalProperty` (botanical, packaging) —
  still **no Offer/price**.
- Fix broken assets: generate a real `og-image.jpg` (1200×630, COLEUS brand),
  create favicon set in `public/icons/`, remove/replace dead `hero-bg.jpg` /
  `nature-bg.jpg` references, handle marketplace logos (or drop the "coming
  soon" logos and keep clean text).
- **Form backend:** wire `EnquiryForm` to a real destination. Options:
  (a) Vercel Serverless Function `/api/enquiry` + email (Resend/Nodemailer), or
  (b) Formspree/Formstack endpoint, or (c) your CRM/webhook. **You choose** —
  this is the top conversion fix.
- Preserve GSC file, sitemap, robots, per-page canonicals, Org/WebSite schema.
- Production build + test all 18 product pages + mobile/tablet/desktop, then
  verify live URLs after deploy (only after your approval).

---

## 6) Decisions I need from you before implementation
1. **Forms** — which backend (Vercel + Resend email / Formspree / your
   webhook)? Provide the email/webhook target.
2. **Certifications** — which of the files in `certifications/` & `logos/`
   are your **real, verifiable** certificates? Or provide the genuine ones.
   Until then we show a neutral quality-process, not cert names.
3. **Botanical names + ingredients + storage** — confirm the verified list
   (I'll draft from the existing data for you to approve).
4. **Original product images** — send the originals (you mentioned you'll
   supply them). I'll match each to its product.
5. **Marketplace logos** — supply the real Amazon/Flipkart/Meesho logos, or
   confirm we keep clean text (no images).
6. **Homepage hero** — keep the current finalized cream full-width hero
   (yes/no).

Everything in this report is a proposal — I have not changed or deployed
anything yet. After you answer (1–6) and approve the homepage direction, I'll
build the homepage preview for your sign-off before any full redesign or
deployment.
