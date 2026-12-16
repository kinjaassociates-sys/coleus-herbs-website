## What changed
Professional AI-assisted customer review & rating system for coleusherbs.com:
- **Homepage** — "What Our Customers Say" section: live average rating, 5/4/3/2/1 distribution bars, recent approved review cards. The section **self-hides until real reviews exist** (no fabricated ratings ever shown).
- **/reviews page** — all approved reviews with product-wise filtering + review submission form.
- **Product pages** — per-product reviews block; `Review` + `AggregateRating` schema.org JSON-LD emitted **only when live data exists** (no incomplete rating schema).
- **Submission** — name, company, product, 1–5 star rating, written feedback, and a required **consent checkbox** (genuine identity + consent to publication). Every submission lands as `pending`.
- **Admin approval** — `/admin/reviews` console guarded by the `REVIEW_ADMIN_TOKEN` env secret (noindex + robots disallowed): approve / reject / delete, with the customer's original text shown side-by-side against the published text.
- **AI polishing (Anthropic, server-side)** — corrects grammar/spelling/punctuation and adds a 1–2 sentence summary **without changing the customer's meaning or inventing content**. If the key is missing or the call fails, the customer's own words publish unchanged. Never a fabricated review.
- **Storage** — Upstash Redis (`UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`); in-memory dev fallback when unconfigured, so the site never breaks without a database.
- **Integrity** — per-IP rate limit (5/hr), one-review dedupe, no phone numbers published, existing SEO metadata + GSC verification file untouched (sitemap adds `/reviews`; robots disallows `/admin/`).

## Why
Real customer reviews with admin approval build trust for B2B/retail buyers. All requirements: average rating + distribution computed automatically from actual approved reviews; product-wise reviews; AI grammar/format/summary assist; mobile-friendly, SEO-friendly, visually consistent with the existing green/cream design system.

## Verified
- `npm run build` clean (39 pages incl. new routes).
- End-to-end on a production build: submit → pending → admin approve → public read (correct 4.5 average + distribution), per-product filtering, invalid slug falls back to all, duplicate → 409, no consent → 400, admin 401 without/wrong token.
- UI checked desktop + mobile 375px: homepage section, /reviews, product pages, admin lock/unlock.

## Go-live checklist (after merge)
1. Vercel env: `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (Upstash free tier).
2. Vercel env: `REVIEW_ADMIN_TOKEN` (strong random, server-side only).
3. Optional: `ANTHROPIC_API_KEY` (enables AI polish; system works without it).
4. Details: `docs/reviews-setup-checklist.md`.

Full rollback path: no review code exists on `main` until this merges.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
