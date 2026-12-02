# LABSSA website

Next.js (App Router), TypeScript, Tailwind CSS, Motion, Shopify Storefront API (headless).

```
npm install
npm run dev        # http://localhost:3000, mock data by default
npm run build && npm start
```

## Where things are

| What | Where |
|---|---|
| Colors, fonts, type sizes | `app/globals.css` (`@theme`), font files in `lib/fonts.ts` |
| Cream or white | `--color-bg` in `app/globals.css` |
| Products (mock) | `lib/products.mock.ts` |
| Mock/Shopify switch | `lib/commerce.ts` (`COMMERCE_MODE`) |
| Email address, Instagram | `lib/site.ts` |
| Hero timeline and logo travel | `components/home/` |

## Assets

- **Hero video:** to change it, put the new file at `assets/hero.mp4`, run `npm run video`. Writes the mp4, webm and poster.
- **Product photos:** add to `product_photos/`, list them in `scripts/prepare-images.mjs`, run `npm run images`
  (macOS 14+). Makes transparent cut-outs so the photos sit on any page color, plus the share images.

## Connecting Shopify

1. Copy `.env.example` to `.env.local`, set `COMMERCE_MODE=shopify` and the two `SHOPIFY_` values.
2. Products need options named **Size** and **Color**, and metafields in the namespace `labssa` with Storefront
   access: `number`, `short_description`, `materials`, `fit`, `care`, `size_guide` (formats in `lib/commerce.shopify.ts`).
3. In Shopify Markets, set up a USD market (US) and a EUR market that includes `SHOPIFY_EUR_COUNTRY`.
4. Upload the transparent cut-outs, not the studio originals, as product images.

## Before launch

- [ ] Confirm the hero clip and its usage rights (subway clip; alternative in `videos_homepage/`)
- [ ] Product names, prices, fabric, origin, fit, care, measurements (all invented in `lib/products.mock.ts`)
- [ ] Higher-resolution jacket photos (supplied at 928 px wide)
- [ ] Email and Instagram in `lib/site.ts`
- [ ] Every `[PLACEHOLDER — replace before launch]`, with the legal pages reviewed
- [ ] Newsletter, notify-me and contact delivery (TODOs in `app/actions.ts`). Until then they work in mock mode only;
      in Shopify mode they tell the visitor to write by email rather than losing the message
- [ ] `NEXT_PUBLIC_SITE_URL`
- [ ] Choose cream or white, then delete `components/ui/BgToggle.tsx` and `components/ui/GridOverlay.tsx` (dev-only 12-column grid, key G)
- [ ] Choose a font pairing on `/dev/type` (dev server, or a build with `LABSSA_DEV_PAGES=1`), apply it in `lib/fonts.ts` and `--font-display` / `--font-sans`, then delete `app/dev/` and `lib/fonts.dev.ts`
- [ ] Swipe through the hero on a real iPhone
