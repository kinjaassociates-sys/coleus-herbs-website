# COLEUS HERBS — E-Commerce Project: Phase 1 Technical Audit + Backup/Rollback Plan

**Date:** 2026-12-15
**Status:** Phase 1 complete — inspection, audit, and backup only. **No source files modified, no packages installed, no environment variables changed, nothing deployed.**
**Mandatory policy honored:** the owner must always be able to return to the original website exactly as it was before e-commerce development started.

---

## 1. Technical audit of the existing website

### Stack & architecture
- **Framework:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Rendering:** fully static SSG (`generateStaticParams`) — **no SSR, no API routes that persist data, no serverless functions**
- **Database: NONE.** Confirmed by source scan (no Prisma/Sequelize/Drizzle/Mongoose/Supabase/Firebase in `package.json` or `src/`). Product data lives in `src/lib/products.ts`; company data in `src/lib/company.ts`; Instagram config in `src/lib/instagram.ts`.
- **Forms:** the enquiry forms are client-side only (simulated success state) — no data is stored anywhere.
- **Implication for rollback:** there are no customer/order records, no DB migrations to reverse, and no data to lose. Rollback is purely a code/deploy operation.

### Pages (37 static routes, all live-verified HTTP 200 on 2026-12-15)
`/` (hero-only + 5 hash-tabs) · `/about` · `/products` (+18 `/products/[slug]` detail pages) · `/quality` · `/manufacturing` · `/why-us` · `/b2b-enquiry` · `/export` · `/contact` · `/blog` · `/shipping` · `/returns` · `/terms` · `/privacy-policy` · `sitemap.xml` · `robots.txt`

### Live features currently in production
- Tab-based homepage navigation (`HomeTabController` + hash links; hero-only on load)
- Retail pricing (MRP / selling / % off) on 17 products + complete `AggregateOffer` JSON-LD; Herbal Extracts enquiry-only (no Offer, by design)
- Bulk-tier prices (1/5/25/50kg) on 14 powders, product pages + consolidated table on `/b2b-enquiry` & `/export`
- Genuine Instagram embeds (9 real `@coleus_herbs` posts, official embed iframes)
- GSC verification file `public/googleb412ac8fb1e10562.html`
- **Privacy rule live:** private phone number `+91 92522 67607` appears 0 times on every public page/metadata (verified this session)

### Configuration & deployment
| Item | Value |
|---|---|
| Hosting | Vercel, auto-deploys the `main` branch of `github.com/kinjaassociates-sys/coleus-herbs-website` |
| Live URL | https://www.coleusherbs.com |
| Git remote | `origin/main` = `56b8808` (in sync, 0/0) |
| `.env.local` (gitignored, NOT committed) | 3 public constants: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_COMPANY_NAME`, `NEXT_PUBLIC_EMAIL` — no secrets, no DB credentials |
| Committed config | `next.config.js`, `tailwind.config.js`, `tsconfig.json`, `postcss.config.js` |
| Untracked local-only files | `.claude/launch.json` (dev server config), `docs/upgrade-audit-and-plan.md`, stray reference assets (`pp/`, loose `.jpg/.pdf`) |

## 2. Backup created (this session) — `ORIGINAL_WEBSITE_BACKUP`

Recorded state: **commit `56b8808d51922c5fe892bccc8b39205e98c39c9d` on `main` (= `origin/main`, the live Vercel deployment).**

| Artifact | Location | Purpose |
|---|---|---|
| Git tag `ORIGINAL_WEBSITE_BACKUP` | in-repo → `56b8808` | instant rollback reference |
| Git branch `backup/original-website` | in-repo → `56b8808` | dedicated backup branch (never modified by dev work) |
| `coleus-source-ORIGINAL_WEBSITE_BACKUP-56b8808.tar.gz` | `C:\Users\kinja\Downloads\COLEUS-backups\` | exact source snapshot (28 MB) |
| `coleus-full-history-ORIGINAL_WEBSITE_BACKUP.bundle` | same folder | full git history, verified intact (30 MB) |
| `BACKUP-RECORD-56b8808.md` | same folder | written record: commit, URL, refs, env names, restore procedures |

Per policy, none of these are ever overwritten or deleted by development phases.

## 3. Development environment & version control plan (for when work starts)

- **Branching:** all e-commerce work on `ecommerce/dev` (created from `56b8808`), **never** on `main` or `backup/original-website`.
- **Staging:** pushing `ecommerce/dev` (or per-phase branches) makes Vercel create **preview deployments** at `*.vercel.app` URLs — a separate staging environment; the production deployment (`main` → coleusherbs.com) is never touched by dev pushes.
- **Checkpoints** (one commit/tag per approved phase):
  - `ECOMMERCE_PHASE_1` · `ECOMMERCE_PHASE_2` · `ECOMMERCE_PHASE_3` · `ECOMMERCE_FINAL_STAGING` (tags on the dev branch)
  - `ORIGINAL_WEBSITE_BACKUP` remains the permanent pre-project reference.
- **Change record:** every phase commit lists modified/added/deleted files in its message; a running log is kept in this docs folder.
- **Payments (when reached):** sandbox/test credentials only; no real customer notifications during testing; live credentials only at final approved go-live.
- **Database (if e-commerce adds one — e.g., orders):** only added on the dev branch with reversible migrations + snapshots; production customer/order records are never overwritten, and rollback of the site code never touches the data layer.

## 4. Rollback procedure — "RESTORE MY ORIGINAL COLEUS HERBS WEBSITE"

1. `git reset --hard ORIGINAL_WEBSITE_BACKUP` on `main` (exact original code: pages, product data, images, SEO, tab navigation)
2. `git push origin main` → Vercel auto-redeploys the original site to coleusherbs.com
3. **Verify** (post-rollback checklist, all previously green): homepage 200 + hero-only tab behavior, all 37 pages 200, GSC file 200, `/icons/*` 200, product prices + Offer schema present, phone-privacy 0 leaks
4. All e-commerce work **remains safe** on `ecommerce/dev` + its tags — rollback loses nothing; it can be resumed or re-merged later
- Fallbacks if git refs were ever lost: restore from the `.bundle` (full history) or extract the `.tar.gz` snapshot and redeploy — both in the backups folder.

## 5. Approval workflow (per the mandatory policy)

Before ANY production change: proposed changes + staging screenshots + list of modified files + test results + rollback explanation are presented, and **explicit approval is required** — silence or general feedback is never treated as permission to deploy.

## 6. Phase 1 restrictions — compliance confirmation

| Restriction | Status |
|---|---|
| Only inspect/audit | ✅ done (this document + live health check) |
| Do not modify source files | ✅ zero changes to `src/`, `public/`, config |
| Do not install packages | ✅ no `npm install` / dependency changes |
| Do not change database schemas | ✅ n/a — no database exists |
| Do not modify environment variables | ✅ `.env.local` untouched (3 public constants recorded) |
| Do not deploy anything | ✅ nothing pushed; `origin/main` still at `56b8808` |
| Original website stays safe & operational | ✅ coleusherbs.com live, all pages 200, all invariants verified |

## 7. Live health check results (2026-12-15, pre-e-commerce baseline)

- 14 main pages + 18 product detail pages: **all HTTP 200**
- Homepage: hero-only on load, 5 section groups rendered in HTML (SEO-safe) and hidden by default; tab switching works via nav hashes
- Pricing: retail MRP/selling/%-off + complete Offer schema on 17 products; Herbal Extracts correctly has **no** Offer; bulk tables on B2B + Export pages
- GSC file `/googleb412ac8fb1e10562.html` → 200; `/images/og-image.jpg` → 200; `/icons/favicon.ico`, `/icons/icon-192x192.png`, `/icons/icon-512x512.png` → 200
- Phone-privacy rule: **0** occurrences of the private number / `tel:` / `wa.me` across all checked pages

**Next step (blocked on owner):** approve this audit + plan, then Phase 1 e-commerce work can begin on `ecommerce/dev` with staging previews and per-phase approval checkpoints.
