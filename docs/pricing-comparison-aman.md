# Coleus Herbs vs Aman Herbals — Pricing Comparison Report

**Status: REPORT ONLY. No prices have been changed.**
Per your brief, this report compares equivalent products and prices from
Aman Herbals so we can use **competitive and similar** pricing. **No live
price or MRP is modified until you approve specific changes in §4.**

- **Coleus source:** `src/lib/products.ts` (current live 100 g retail prices + MRP).
- **Aman source:** `https://amanherbals.com/products.json` (Shopify catalog,
  67 products). Fetched 2026-12-16. Prices in INR.
- **Normalization:** Aman sells mostly in **bundles** ("Pack of 2/3/4/5" of a
  100 g unit) and **larger packs (200 g–1 kg)**. To compare apples-to-apples,
  each Aman price is converted to a **per-100 g rate** (`price ÷ total grams`).
  Coleus headlines a single 100 g retail price, so its per-100 g rate is just
  its listed price.

---

## 1. How to read "per-100 g"

- Coleus **Neem 100 g = ₹129** → ₹129 / 100 g.
- Aman **Shikakai "100 g (Pack of 2)" = ₹249** → 2 × 100 g = 200 g for ₹249 → **₹124.50 / 100 g**.
- Aman **Moringa "200 g = ₹249"** → **₹124.50 / 100 g**.

Where Aman only sells in bundles, its *single* 100 g unit (e.g. Neem "Pack of
1 = ₹239") is also shown, because a first-time buyer can only buy the
smallest listed unit.

---

## 2. Product-by-product comparison

Coleus prices are its current **sale price / MRP (100 g)** unless noted.
Aman "single" = smallest purchasable unit; "bundle/100 g" = cheapest
per-100 g rate available.

| Coleus product (100 g unless noted) | Coleus ₹ | Coleus MRP ₹ | Aman equivalent | Aman single ₹ | Aman per-100 g ₹ | Competitive? |
|---|---|---|---|---|---|---|
| **Neem Powder** | 129 | 199 | Neem 100 g | 239 | 119.50 (Pk 2 ₹239) | ✅ cheaper than single; in line w/ bundle |
| **Shikakai Powder** | 199 | 300 | Shikakai 100 g | 209 | 124.50 (Pk 2 ₹249) | ⚠️ pricier than Aman bundle |
| **Amla Powder** | 199 | 300 | Amla 100 g | — | 124.50 (Pk 2 ₹249) | ⚠️ pricier than Aman bundle |
| **Moringa Powder** | 199 | 300 | Moringa 200 g ₹249 | 249 | 124.50 | ⚠️ pricier than Aman per-100 g |
| **Reetha / Aritha Powder** | 179 | 275 | Aritha 100 g | 219 | 109.50 (Pk 2 ₹219) | ⚠️ pricier than Aman bundle |
| **Mehndi / Henna Powder** | 165 | 249 | Henna 100 g | 219 | 59.80 (500 g ₹299) | ✅ below Aman 100 g; above 500 g rate |
| **Indigo Powder** | 189 | 290 | Indigo 100 g | 219 | 39.90 (1 kg ₹399) | ✅ below Aman 100 g; above 1 kg rate |
| **Multani Mitti** | 159 | 245 | Multani Mitti 250 g ₹199 | 199 | 34.90 (1 kg ₹349) | ✅ below single; above 1 kg rate |
| **Bhringraj Powder** | 199 | 300 | Bhringraj 100 g | 249 | 124.50 (Pk 2 ₹249) | ⚠️ pricier than Aman bundle |
| **Hibiscus Powder** | 225 | 345 | Hibiscus 200 g ₹249 | 249 | 124.50 | ⚠️ pricier than Aman per-100 g |
| **Rosemary Leaves** | 165 | 249 | Rosemary 200 g Pk 2 ₹249 | 249 | 62.25 | ⚠️ pricier than Aman per-100 g |
| **Aloe Vera Powder** | 149 | 230 | Aloe Vera Gel 200 g ₹300 (different form) | 300 | 150 (gel) | ✅ in line |
| **Ashwagandha Powder** | 325 | 500 | Ashwagandha 200 g ₹249 | 249 | 124.50 | ❌ notably higher per-100 g (premium root) |
| **Tulsi Powder** | 165 | 249 | No direct equivalent (Aman sells basil *seeds*) | — | — | n/a |
| **Charcoal Face Wash 100 ml** | 229 | 349 | No equivalent (Aman = powders; closest: Rose Water Mist 100 ml ₹250) | 250 | — | ✅ in line |
| **Hair Color — Natural Brown 60 g** | 399 | 599 | Henna+Indigo combo 500 g ₹455 (rough) | 455 | 91 (combo) | ✅ cheaper than equivalent combo |
| **Honey & Almond Body Lotion 300 ml** | 299 | 450 | No equivalent (Aman = powders) | — | — | n/a |
| **Herbal Extracts** | B2B / enquiry | — | No equivalent (Aman = raw powders) | — | — | n/a |

### Products Coleus has that Aman does **not**
Tulsi, Charcoal Face Wash, Honey & Almond Body Lotion, Herbal Extracts,
and the finished "Natural Brown" hair-color stick. These have no Aman
equivalent, so no price change is warranted from this comparison.

### Products Aman has that Coleus does **not**
Kasturi Manjal (Haldi), Beetroot, Orange, Sandalwood, Rose Petal, Ubtan,
Jamun, Kaunch, Manjistha, Methi, Punarnava, Shatavari, Safed Musli,
Basil/Chia seeds, Gond Katira, Gokhru, Arjun Chaal, Mulethi (licorice),
and many 200 g "Ayurvedic herb" powders (₹249 each). **None of these are
Coleus products** — they are Aman-only SKUs and are **not** imported.

---

## 3. Key findings

1. **Coleus single-unit 100 g prices are competitive at the point of
   sale** — every Coleus 100 g price is **below Aman's single 100 g unit**
   (e.g. Neem ₹129 vs ₹239; Shikakai ₹199 vs ₹209; Bhringraj ₹199 vs ₹249).
2. **Aman's real discount engine is its bundles.** Its 100 g "Pack of 2/3/4/5"
   and its 200 g–1 kg packs drive the **per-100 g rate down to ≈ ₹40–₹125**,
   which is *below* most Coleus 100 g prices. So on a **per-gram** basis,
   Coleus looks more expensive on: **Shikakai, Amla, Moringa, Reetha,
   Bhringraj, Hibiscus, Rosemary** and (most) **Ashwagandha**.
3. **Coleus has no mid-size retail bundles** in the storefront (200 g / 500 g
   / 1 kg) — it jumps from 100 g straight to **1 kg+ bulk tiers**. That is the
   main reason its per-100 g rate sits above Aman's.

---

## 4. Recommended changes (require your approval — NOT yet applied)

Pick any subset; I will implement only what you approve, in
`src/lib/products.ts`, and re-verify. Nothing is changed until then.

- **Option A — Add Aman-style mid-size retail bundles** (recommended).
  Add 200 g / 500 g / 1 kg retail variants to the flagged powders
  (Shikakai, Amla, Moringa, Reetha, Bhringraj, Hibiscus, Rosemary,
  Ashwagandha) priced to match Aman's per-100 g (≈ ₹124.50 / 100 g for
  200 g packs). This makes Coleus competitive *per gram* while keeping the
  100 g headline price and MRP untouched. Highest impact, most faithful to
  Aman's structure.

- **Option B — Lower selected 100 g prices to meet Aman.**
  For the ⚠️/❌ rows, drop the 100 g sale price so the per-100 g rate matches
  Aman (e.g. Shikakai 199 → 125, Moringa 199 → 125, Bhringraj 199 → 125,
  Ashwagandha 325 → 150). This changes visible live prices + MRP; use only
  if you want direct 100 g parity.

- **Option C — No changes.**
  Keep current prices. They are already **below Aman's single 100 g unit**,
  so they remain competitive for a first-time buyer; you just forgo the
  per-gram advantage Aman gets from bundles.

- **Do not touch:** Tulsi, Charcoal Face Wash, Body Lotion, Herbal
  Extracts, Natural Brown hair color — no Aman equivalent, current prices
  stand.

**Awaiting your approval** on which option (A / B / C, or a mix) to apply.
