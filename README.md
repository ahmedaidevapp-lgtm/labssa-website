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
| Page colour (cream) | `--color-bg` in `app/globals.css` |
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

## Hosting (Cloudflare Workers, free plan)

Runs through OpenNext (`open-next.config.ts`, `wrangler.jsonc`). `npm run preview` builds and runs it locally in
Cloudflare's runtime; pushes to `main` deploy once the repo is connected.

1. **Connect the repo:** Cloudflare dashboard > **Workers & Pages > Create > Import a repository** > GitHub >
   `labssa-website`. Project name `labssa` (must match `name` in `wrangler.jsonc`).
   Build command `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`.
2. **Variables** (Settings > Build > Variables, because pages are built ahead): `NEXT_PUBLIC_SITE_URL=https://shoplabssa.com`.
   Later the `SHOPIFY_` values, in both Build variables and Settings > Variables and Secrets (as secrets).
3. **Domain:** add `shoplabssa.com` to Cloudflare (**Add a domain**, Free plan), check the imported DNS records, then
   in Squarespace (**Domains > shoplabssa.com > DNS > Nameservers > Use custom nameservers**) enter the two Cloudflare
   nameservers. When Cloudflare says the domain is active: Worker > **Settings > Domains & Routes > Add > Custom
   domain**, add `shoplabssa.com` and `www.shoplabssa.com`. Then **Rules > Redirect Rules** (template "Redirect from
   WWW to root") so `www` goes to the bare domain.
4. **When Shopify is live:** pages are currently served exactly as built (fine in mock mode). For prices to refresh
   on their own timer, create an R2 bucket `labssa-opennext-cache`, add it to `wrangler.jsonc` as
   `NEXT_INC_CACHE_R2_BUCKET`, and switch `open-next.config.ts` to the R2 incremental cache.

## Before launch

- [ ] Confirm the hero clip and its usage rights (subway clip; alternative in `videos_homepage/`)
- [ ] Product names, prices, fabric, origin, fit, care, measurements (all invented in `lib/products.mock.ts`)
- [ ] Higher-resolution jacket photos (supplied at 928 px wide)
- [ ] Email and Instagram in `lib/site.ts`
- [ ] Every `[PLACEHOLDER — replace before launch]`, with the legal pages reviewed
- [ ] Newsletter, notify-me and contact delivery (TODOs in `app/actions.ts`). Until then they work in mock mode only;
      in Shopify mode they tell the visitor to write by email rather than losing the message
- [ ] `NEXT_PUBLIC_SITE_URL`
- [ ] Swipe through the hero on a real iPhone
