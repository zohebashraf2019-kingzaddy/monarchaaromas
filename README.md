# Monarcha Aromas — Cinematic Fragrance Storefront

Premium website redesign demonstration for **Monarcha Aromas** (Reno / Sparks, NV) by **Nexora Digital LLC**.

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Vercel-ready · Square checkout

## Highlights
- **Cinematic hero** with six fragrance worlds (Golden Amber, Romantic Rose, Ocean Breeze, Vanilla Luxury, Wild Forest, Midnight Elegance). Switching re-colors the whole scene, swaps particles (embers, petals, bubbles, leaves, smoke), animates the bottle out and back in, and updates the purchase panel. Works with mouse parallax, swipe on mobile, and ← → keys. Honors reduced-motion.
- **All 47 scents** in `lib/catalog.ts`: one config file drives the hero, catalog, product pages, finder, sitemap and structured data.
- **Catalog**: search, Women / Men / Unisex / New / Favorites tabs, mood filter, sorting, quick preview, favorites, share, size selector, add to bag.
- **Product pages** (`/fragrance/[slug]`) with themed backgrounds, image zoom, size and quantity, Buy Now, related scents, Product and Breadcrumb JSON-LD.
- **Find Your Signature Scent** quiz, **Gift Bundle Builder**, **Gallery & Reels** (real Instagram and TikTok embeds), wholesale, custom order, gift card and contact forms, FAQ with FAQPage schema, policies.
- **Cart drawer**, free-shipping progress bar, promo codes, shipping or Sparks pickup, and **Square checkout** (`/api/checkout`).
- SEO: per-page metadata, `sitemap.xml`, `robots.txt`, Open Graph, Store schema, optional GA4.

## Verified vs. demo data
| Item | Status |
|---|---|
| 45 product names, categories, artwork, Square product URLs | ✅ From monarchaaromas.square.site (Dec 2026) |
| Sizes and prices: 10 ml roller $10 · 30 ml roller $25 · 50 ml spray $45 | ✅ Square |
| Free shipping over $50 · Store pickup in Vista, Sparks NV | ✅ Square |
| "Most Loved" order | ✅ Square popularity sort |
| Email, Instagram, Facebook, TikTok | ✅ |
| Almond oil base, almond-free on request | ✅ Business social posts |
| Althair & Blue Talisman (NEW) | ⚠️ Not on Square yet, so they use a branded placeholder tile |
| Scent "moods" used by the finder and filters | ⚠️ Mapped from each product's ingredient artwork; owner to confirm |
| Official scent notes | ⏳ Not published; product pages say "coming soon" |
| Promo codes WELCOME10 / MONARCHA15 / AROMAS10 / FREESHIP | ⚠️ Suggested, pending owner approval (`lib/promos.ts`) |
| $6 shipping under $50 | ⚠️ Placeholder (`lib/promos.ts`) |
| Policies | ⚠️ Drafts for owner review |
| Accounts, gift cards, newsletter | 🧪 Demonstration features |
| Hero bottle | 🧪 Conceptual SVG render modeled on the real 50 ml bottle |

## Going live with Square
1. In the Square Developer Dashboard, create an app and copy the **production access token**.
2. In Vercel → Project → Settings → Environment Variables, add:
   - `SQUARE_ACCESS_TOKEN`: the token (server-only, never exposed to the browser)
   - `SQUARE_LOCATION_ID`: `LYQEA2RDC8Y1B` (the store's location, from the Square site)
   - `SQUARE_ENVIRONMENT`: `production`
   - `NEXT_PUBLIC_SITE_URL`: the live domain
3. Redeploy. Checkout then creates a Square-hosted payment link that supports cards, Apple Pay, Google Pay and Cash App Pay. Square handles receipts, and orders appear in the Square Dashboard. Prices are always recalculated on the server.

Without the token, checkout runs in **demonstration mode** and shows a clearly labeled sample confirmation.

## Develop
```bash
npm install
npm run dev
```

## Editing the catalog
Edit `lib/catalog.ts`. Each fragrance has `inspiredBy`, `collection`, `moods`, `env` (hero theme), `image` and `squarePath`. Add product images to `public/images/products/<slug>.jpg`.

---
*Our fragrance oils are inspired by popular designer scents and are not affiliated with or endorsed by the original brands.*
