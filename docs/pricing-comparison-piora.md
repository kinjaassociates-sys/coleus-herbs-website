# COLEUS HERBS — PIORA Competitor Price Comparison Report
**Date:** 2026-12-14 · **Status: DRAFT FOR APPROVAL — nothing published or deployed**
**Source:** live capture of https://www.pioraofficial.in/ (homepage + /search/{powder, hair, face, neem, herbal, tulsi, henna, rose, multani, sandal, amla, moringa}) on 2026-12-14. All PIORA figures are exactly as their site reports them (MRP = `mrp`, selling price = `discountedPrice`). Parser: `parse_piora.py`, raw catalog: `C:\Users\kinja\AppData\Local\Temp\piora_catalog.json`.

---

## 1. How PIORA prices (pattern observed)

- Retail D2C brand; sells **only small packs: 50g / 100g / 150g / 200g** (plus 100 ml for Rosemary Water). No bulk/B2B tiers.
- Every SKU is sold **MRP + ~35% off** (range observed: 26–39%). Selling price ≈ 65–68% of MRP.
- MRP tiers cluster at: ₹153–158 (entry 50g), ₹199–275 (mid), ₹293–308 (standard 100g), ₹348–465 (premium 100g / larger packs), ₹503–525 (Ashwagandha / Papaya 150g).
- **Implied per-kg selling price** (their 100g sell ÷ 0.1) — the key benchmark for COLEUS bulk pricing:

| PIORA product (100g) | MRP | Sell | % off | Implied ₹/kg (sell) |
|---|---|---|---|---|
| Neem | 199 | 129 | 35 | 1,290 |
| Aloe Vera | 230 | 149 | 35 | 1,490 |
| Multani Mitti | 246 | 159 | 35 | 1,590 |
| Reetha | 275 | 179 | 35 | 1,790 |
| Indigo | 293 | 189 | 35 | 1,890 |
| Amla | 308 | 199 | 35 | 1,990 |
| Moringa | 308 | 199 | 35 | 1,990 |
| Shikakai | 308 | 199 | 35 | 1,990 |
| Bhringraj | 308 | 199 | 35 | 1,990 |
| Hibiscus | 348 | 225 | 35 | 2,250 |
| Ashwagandha | 503 | 325 | 35 | 3,250 |

Secondary sizes (50g / 150g / 200g) captured per product in §3 of the main table where relevant.

## 2. Format / positioning differences (per instruction #4 — not assumed equivalent)

- **Pack sizes:** PIORA = 50–200g retail only. COLEUS = 100g–50kg (B2B/bulk). Only the **100g** size is directly comparable; 250g/500g/1kg+ have **no PIORA equivalent** and are priced by per-kg scaling.
- **Finished products:** COLEUS's face wash (100 ml tube), hair color (60g formulation, "peptide advantage"), body lotion (300 ml) are **formulated goods**. PIORA sells DIY powders/clays + one aloe gel + one rosemary mist. No 1:1 match — these are priced from general market context, clearly flagged.
- **Rosemary:** COLEUS sells dried *leaves*; PIORA sells a *Rosemary Water mist (100 ml)*. Different formats — used only as a directional reference.
- **Bulk:** PIORA has no bulk pricing at all. COLEUS's 5/25/50kg tiers are priced from per-kg benchmarks with a bulk discount ladder (see §5) — **to be validated against your actual COGS before approval.**

## 3. Product-wise comparison + recommended COLEUS pricing (100g / headline size)

Recommended figures are **proposals for your approval only** — anchored to the PIORA benchmark, not copied. Rationale codes: **[P]** parity with benchmark · **[V]** value position (slightly under benchmark) · **[X]** no competitor SKU — market-context anchor · **[B]** B2B-only, no public price.

| # | COLEUS product (headline size) | Closest PIORA match | PIORA MRP | PIORA sell | PIORA %off | **Recommended COLEUS MRP** | **Recommended COLEUS sell** | %off | Basis |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Neem Powder 100g | Piora Neem Powder 100g | ₹199 | ₹129 | 35 | **₹199** | **₹129** | 35 | [P] |
| 2 | Ashwagandha 100g | Piora Ashwagandha 100g | ₹503 | ₹325 | 35 | **₹500** | **₹325** | 35 | [P] |
| 3 | Amla Powder 100g | Piora Amla 100g | ₹308 | ₹199 | 35 | **₹300** | **₹199** | 34 | [P] |
| 4 | Moringa 100g | Piora Moringa 100g | ₹308 | ₹199 | 35 | **₹300** | **₹199** | 34 | [P] |
| 5 | Tulsi 100g | **None** (no Tulsi SKU) | — | — | — | **₹249** | **₹165** | 34 | [X] mid-tier powder band (₹150–200 sell) |
| 6 | Shikakai 100g | Piora Shikakai 100g | ₹308 | ₹199 | 35 | **₹300** | **₹199** | 34 | [P] |
| 7 | Reetha 100g | Piora Reetha 100g | ₹275 | ₹179 | 35 | **₹275** | **₹179** | 35 | [P] |
| 8 | Multani Mitti 100g | Piora Multani Mitti 100g | ₹246 | ₹159 | 35 | **₹245** | **₹159** | 35 | [P] |
| 9 | Aloe Vera 100g | Piora Aloe Vera 100g | ₹230 | ₹149 | 35 | **₹230** | **₹149** | 35 | [P] |
| 10 | Indigo 100g | Piora Indigo 100g | ₹293 | ₹189 | 35 | **₹290** | **₹189** | 35 | [P] |
| 11 | Mehndi (Henna) 100g | **None** (no henna SKU; closest = Indigo) | ref ₹293 | ref ₹189 | — | **₹249** | **₹165** | 34 | [X] Sojat henna is origin-premium but positioned under Indigo tier; no benchmark |
| 12 | Bhringraj 100g | Piora Bhringraj 100g | ₹308 | ₹199 | 35 | **₹300** | **₹199** | 34 | [P] |
| 13 | Hibiscus 100g | Piora Hibiscus 100g | ₹348 | ₹225 | 35 | **₹345** | **₹225** | 35 | [P] |
| 14 | Rosemary Leaves 100g | None (PIORA: Rosemary *Water* mist 100 ml, ₹308/₹199) | ref | ref | — | **₹249** | **₹165** | 34 | [X] dried-leaf format priced mid-tier, below the mist's sell |
| 15 | Charcoal Face Wash 100ml | None 1:1 (PIORA charcoal = *powder/pack*, 100g MRP ₹308/₹199) | ref | ref | — | **₹349** | **₹229** | 34 | [X] formulated wash commands a step above DIY powder tier |
| 16 | Hair Color 60g (formulation) | None (PIORA sells DIY Indigo powder only) | — | — | — | **₹599** | **₹399** | 33 | [X] no-PPD/peptide formulation tier; general hair-color market ₹300–600 → mid-premium |
| 17 | Body Lotion 300ml | None (PIORA has no lotion; closest = aloe gel 250g ₹355/₹229) | ref | ref | — | **₹450** | **₹299** | 34 | [X] body-lotion market context; almond+SF feature justifies above gel tier |
| 18 | Herbal Extracts | None | — | — | — | **No public price** | — | — | [B] B2B — priced on enquiry only, avoids inventing figures |

### Secondary PIORA sizes captured (for reference when you pick pack tiers)

| PIORA product | 50g | 150g | 200g |
|---|---|---|---|
| Neem | MRP 153 / sell 99 | — | — |
| Ashwagandha | MRP 463 / sell 299 | — | — |
| Amla | MRP 230 / sell 149 | — | — |
| Moringa | MRP 200 / sell 129 | MRP 385 / sell 249 | — |
| Reetha | MRP 199 / sell 129 | — | — |
| Multani Mitti | — | — | MRP 308 / sell 199 |
| Aloe Vera | MRP 193 / sell 125 | — | — |
| Indigo | MRP 200 / sell 129 | — | MRP 340 / sell 229 |
| Bhringraj | MRP 246 / sell 149 | — | — |
| Hibiscus | MRP 230 / sell 159 | MRP 432 / sell 279 | — |
| Shikakai | MRP 199 / sell 129 | — | — |
| Charcoal (face pack) | MRP 230 / sell 149 | MRP 354 / sell 229 | — |

## 4. PIORA-only products (no COLEUS equivalent — 15 SKUs)

Beetroot, Mulathi (licorice), Papaya (powder + pack), Pomegranate (powder + pack), Orange Peel, Rose Petal, Sandalwood, French Caramel/Chocolate/Green/Pink Clays, Pure Aloe Gel, Rosemary Water, Charcoal Face Pack, Activated Charcoal Powder, Bridal Glow Face Pack. → Not a pricing issue; optional future catalogue additions, none affect COLEUS prices.

## 5. Bulk-tier recommendation (250g → 50kg) — APPROVED & LIVE (2026-12-15)

> **APPROVED & DEPLOYED (commit 97b6825+):** user approved this §5 ladder on 2026-12-15
> ("approve / live kar do deploy"). All 14 powder products now carry the 1kg/5kg/25kg/50kg
> per-kg prices computed from the ladder below (rounded up to the nearest ₹5), displayed on
> their product pages, and as a consolidated table on /b2b-enquiry and /export
> (`BulkPricingTable`, single source of truth = `products.ts`). Bulk prices are
> deliberately NOT emitted in JSON-LD Offer (retail Offer remains a single-size,
> complete schema). 250g/500g tiers and all finished products (face wash, hair color,
> body lotion) + Herbal Extracts remain on-enquiry by design.

PIORA sets no bulk reference, so bulk tiers follow a ladder off the **100g implied per-kg selling price** (§1):

| Size | Suggested per-kg price vs PIORA implied per-kg sell | Rationale |
|---|---|---|
| 250g–500g | = retail ₹/kg (no discount) | Retail convenience tiers |
| 1 kg | −10% | first bulk step |
| 5 kg | −20% | distributor |
| 25 kg | −30% | contract volume |
| 50 kg | −35% | contract export, price on confirmation |

Example — Neem (implied ₹1,290/kg): 1 kg ≈ ₹1,160 · 5 kg ≈ ₹1,030/kg · 25 kg ≈ ₹900/kg · 50 kg ≈ ₹840/kg. Same ladder applied to every matched powder using its own §1 figure (values rounded up to the nearest ₹5 in `products.ts`). **Approved by the owner on 2026-12-15 — live on the site.** If COGS/margins require a different bulk floor, adjust the `bulkPrices` entries in `src/lib/products.ts` (single source of truth).

## 6. Approval checklist (do not deploy until all ticked)

- [x] 1. Accept/adjust recommended MRP + sell + discount for each of rows 1–17 above (row 18 stays enquiry-only) — **approved 2026-12-14**, deployed in `97b6825`.
- [x] 2. Confirm the pack sizes that will actually carry public prices — **100g retail price live on all 17 priced products**; 250g/500g/1kg+ shown as size options, 1/5/25/50kg carry approved bulk prices.
- [x] 3. Confirm or amend the bulk ladder §5 — **approved 2026-12-15**, 1/5/25/50kg prices live.
- [x] 4. Confirm display rule: MRP struck-through + selling price + "% OFF" badge (PIORA-style) — consistent with instruction #7. — **done, live.**
- [x] 5. Confirm JSON-LD `Offer` schema to be re-introduced **only** for products with approved prices (per your earlier rule: no incomplete Offer schema). — **done: complete `AggregateOffer` for priced products only.**
- [x] 6. Approve implementation: prices in `src/lib/products.ts` (new `pricing` field), product pages + featured-product section, sitemap/SEO unchanged, no URL changes. — **done & deployed.**

**No changes have been made to the website. No prices are published anywhere.**
