# Customer Review System — Setup & Go-Live Checklist

Branch: `feature/customer-reviews` (built on `main` @ 6655ab7). Nothing here
touches production until you explicitly approve merging to `main`.

## What was built
| Piece | Where |
|---|---|
| Homepage "What Our Customers Say" section (live avg rating + 5/4/3/2/1 distribution + cards; self-hides until real reviews exist) | `src/components/sections/CustomerReviews.tsx` |
| `/reviews` page — product-wise filtering, all reviews, submit form | `src/app/reviews/page.tsx`, `src/components/reviews/ReviewsPageClient.tsx` |
| Per-product reviews block + `Review` / `AggregateRating` JSON-LD (only when data exists) | `src/components/reviews/ProductReviews.tsx` |
| Submission form: name, company, product, 1–5 stars, feedback, **consent checkbox** | `src/components/reviews/ReviewForm.tsx` |
| Admin approval console (approve / reject / delete; side-by-side original vs published text) | `src/app/admin/reviews/` (locked by `REVIEW_ADMIN_TOKEN`) |
| API: public read, submit, admin | `src/app/api/reviews/` |
| Storage: Upstash Redis; dev in-memory fallback when unconfigured | `src/lib/reviews/store.ts` |
| AI polish (Anthropic): grammar/spelling/format + 1–2 line summary only; falls back to the customer's own words on any failure — **never fabricates** | `src/lib/reviews/polish.ts` |

## Go-live steps (only after you approve merging to main)
1. **Upstash Redis** (free tier): create a database at https://upstash.io, then add to
   Vercel → project → Settings → Environment Variables (all environments or Production):
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
2. **Admin token**: pick a long random string (e.g. `openssl rand -hex 16` or
   https://www.passwordgenerator.net) and add it to Vercel as `REVIEW_ADMIN_TOKEN`
   (server-side only — do NOT prefix with `NEXT_PUBLIC_`). Keep it secret.
3. **Anthropic key (optional but enables AI polish)**: add `ANTHROPIC_API_KEY`
   to Vercel env. Without it the system still works — reviews publish exactly
   as the customer wrote them.
4. Merge `feature/customer-reviews` → `main` (Vercel auto-deploys).

## Notes
- `/reviews` is `noindex, follow` (companion page; SEO weight stays on homepage +
  product pages). `/admin/reviews` is `noindex, nofollow` and disallowed in robots.
- Existing SEO content, GSC verification file, pricing and product data are untouched.
- Rollback: `git checkout main` (or `backup/original-website`) — no review code
  is merged into `main` until you approve.
- `.env.local` currently holds `REVIEW_ADMIN_TOKEN=dev-placeholder-token`
  (gitignored) for local testing — replace with your real token locally.
