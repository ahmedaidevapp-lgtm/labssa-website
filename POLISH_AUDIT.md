# LABSSA polish audit (v2, before any changes)

Screenshots: `screenshots/before/` (118 files). The naming is `<page>-<width>.png` for full pages, `<page>-fold-<width>.png` for the first screen, and `home-hero|travel|landed|products-<width>.png` for the home scroll states. Also `menu-`, `cart-`, `sizeguide-`, `sizes-` and `consent-`. The measured values are in `screenshots/before/metrics.json`.

The capture setup was a dev server, 1× pixel density, consent cookie set (so the banner is hidden) and the dev cream/white toggle hidden.

**Already right (no action):** no horizontal overflow at any width. No `border-radius` anywhere except the invisible native radio. Only one font weight (400) is in use. No bold serif. Functional text (nav, prices, buttons, accordions, forms, footer) is already sans. Copy already uses ’ and —. Every border is already 1px. The hero logo lands exactly in the slot at every width (logo = slot: `[40,17,108,30]` at 1280 and `[20,15,92,26]` at 390).

---

## 1. Scale (“everything feels zoomed in”)

| # | Where | Viewport | Problem |
|---|---|---|---|
| S1 | All pages | 1440, 1920 | There's no max container width. Content runs to 1840px wide at 1920, and the header nav sits 1840px away from the logo. |
| S2 | Global `--gutter` | 768–1920 | The side padding is 40px from 768px up. The spec asks for 32px on tablet and 48px on desktop. |
| S3 | `--text-hero` (`clamp(2.75rem, 7.2vw, 7rem)`) | 1280 / 1920 | It's 92px at 1280 and 112px at 1920. It's used for the home intro, About, FAQ, Privacy, Contact, the 404 title and the menu links. At 1280, “FAQ” takes a 284px-tall block and “Contact” takes 188px. |
| S4 | `--text-title` (`4.2vw`, max 64px) | 1280 | The PDP title is **54px** in a 368px column and wraps to 2 lines (“The Knit / Hoodie”). It's 64px at 1920. |
| S5 | `--text-statement` (`3.1vw`, max 48px) | 1280 | Product names on cards are **40px**. The About paragraphs are 40px serif and run **9 lines** at about 15 characters per line. The home closing statement is 40px over 3 lines. |
| S6 | Home and Shop cards | 1280×800 | The image frame is **580×725**. On /shop it starts at y=159, so the name and price sit at about y=950. **Neither card fits on screen with its name.** At 1920 the frame is 900×1125. |
| S7 | Card and PDP image frames | all | `object-fit: cover` in a 4:5 frame with no inner padding. Nothing is cropped today only because the cut-outs are 4:5 too. Any Shopify photo in another ratio will be cropped. |
| S8 | Card images | all | The two garments render at different scales. At 1280 the hoodie is about 445px wide in its frame and the jacket about 527px (+18%), so the jacket looks “closer”. |
| S9 | PDP gallery | 1280 | Each photo is **768×960, which is 120% of the viewport height**. You have to scroll to see the hem. At 1920 it's 1152×1440 (133%). The gallery also runs to x=0 with no left gutter, while the logo sits at x=40. |
| S10 | PDP “Also in the collection” | 1280 | The card frame is **896×1120**, the largest image on the page. It's bigger than the product you're actually viewing. |
| S11 | Hero logo (`--hero-logo-w: 40vw`) | 1440 / 1920 | It's 576px at 1440 and **768px at 1920**. The cap should be about 560px. At 1280 it's 512px (fine). |
| S12 | Header logo | all | 108px on desktop and 92px on phone. Both are in range (96–120 / 80–96). No change needed, but it moves inward once the container is capped (S1). |
| S13 | Footer logo | 1280 | 224px wide, more than twice the header logo. It's the loudest mark on inner pages. |
| S14 | Cart drawer | 1280 / 1920 | Width is `max(50vw, 420px)`: 640px at 1280 and 960px at 1920. The single line item floats in a huge panel. |
| S15 | Running text | 1280 | FAQ and legal answers run about 530px at 13px, roughly **85 characters per line**. The PDP description reaches about 80 at 1920. |
| S16 | Icons | all | Menu icon 24px (header) and **28px** (hero), close 20px, zoom arrows 24px, input arrow 20px, accordion +/− **10px**, select chevron 10px. The cart quantity − / + are 13px text glyphs, not icons. |
| S17 | Menu overlay | 1280 | The links use `text-hero` (92px), so the four links make a 400px-tall stack. |
| S18 | Size guide panel | 1280 | The product name is 54px inside a 512px panel. |

## 2. Font sizes

The site currently has **5 text sizes, none matching the spec table**. Body is 13px everywhere. There are also two hard-coded sizes.

| # | Element | Now (390 / 1280) | Spec token → target |
|---|---|---|---|
| F1 | Home intro “First collection. Two pieces.” | 44 / 92px | `display`: 32 → 56 max |
| F2 | About opening line | 44 / 92px | `display` |
| F3 | Page titles: FAQ, Contact, Privacy, Terms, Shipping, 404 | 44 / 92px | `h1`: 26 / 36 |
| F4 | PDP product name | 36 / 54px | `h1`: 26 / 36 |
| F5 | Product name on cards | 28 / 40px | `h2`: 20 / 24 |
| F6 | Cart line title | hard-coded `text-[1.25rem]` / `md:text-[1.5rem]` | `h2` token |
| F7 | “Your bag is empty.”, size-guide title | 36 / 54px (`text-title`) | `h1` |
| F8 | About block paragraphs, home closing statement | 28 / 40px serif | ❓ see Decision 3 |
| F9 | Body text: descriptions, FAQ answers, contact intro | **13px** | `body`: 15 / 16 |
| F10 | Prices, footer links, accordion content | 13px | `small`: 13 / 14 (prices are not tabular on cards or the PDP) |
| F11 | Labels: nav, buttons, sizes, “01” | 11px, +0.04em | `label`: 11 / 12, +0.08em |
| F12 | Inputs | 16px phone / 13px desktop | Keep ≥16px on phone (otherwise iOS zooms in on focus), 14px desktop |
| F13 | Size boxes (XS–XL) | 13px sentence-case | `label` (uppercase, tracked) |
| F14 | Display letter-spacing | −0.02em on `hero` | −0.01em |
| F15 | EmailForm message | `text-label` (11px) for error text | `small`. Errors shouldn't be the smallest text on the page. |

## 3. Font quality

| # | Where | Problem |
|---|---|---|
| Q1 | `globals.css` | Optical size is pinned with `font-variation-settings: "opsz" 24` on every heading. A 92px heading therefore uses the 24pt master: heavier hairlines and tighter apertures than the face intends at that size. The spec asks for `font-optical-sizing: auto` (see Decision 4). |
| Q2 | Serif sizes | The serif only appears at ≥20px. That's good, but under the new scale cards would sit at 20px on phone, the bottom of the serif's range. Worth checking in `/dev/type`. |
| Q3 | Typographic details | `text-wrap: balance` is set on h1–h3, but not on serif `<p>` statements, which use `.font-display`. `pretty` is set on `p`. |
| Q4 | Weights | Only 400 is in use. The spec allows 400 and 500, so 500 is free for the Cormorant option. |
| Q5 | Font pairing | There's no comparison page yet. `/dev/type` will be built in step 4. |

## 4. Spacing

| # | Where | Problem |
|---|---|---|
| P1 | Everywhere | **45 off-scale spacing values**: `mt-10`/`py-10` (40px ×9), `py-4.5` (18px ×4), `py-2.5`/`p-2.5` (10px ×5), `gap-5`/`pt-5`/`mt-5` (20px ×5), `py-20`/`mt-20`/`gap-y-20` (80px ×4), `py-14`/`pt-14`/`gap-14` (56px ×3), `pt-28`/`mt-28` (112px), `py-40`/`space-y-40` (160px), `gap-9` (36px), `pb-7` (28px), `gap-y-1.5`/`pt-1.5` (6px). Plus `svh`-based padding: Intro `6svh`/`7svh`/`9svh`, home statement `14svh`/`18svh`. |
| P2 | Section rhythm | Inconsistent: home statement about 112–144px (svh-based), About blocks 160px, PDP “Also” 128px, footer top 96px, footer logo row 112px. |
| P3 | PDP stack (spec → now) | number→name 8 → **12**, name→price 8 → **16**, price→desc 24 → 24 ✓, desc→colour → 24, colour→sizes 32 → **40**, sizes→button 24 → **16**, button→accordions 48 → **32 + a 24px status line**. |
| P4 | FAQ / legal | The `[PLACEHOLDER]` label sits at x=440 but the answer column starts at x=451, **11px off**. The label uses `ml-[33.333%]` while the grid has a 32px gap. |
| P5 | PDP “Also in the collection” | The label is at x=40 but the card is centred in `max-w-4xl`, with its number at x≈190. They don't share a left edge. |
| P6 | Header | “CART (0)” sits 1px lower than SHOP/ABOUT/CONTACT (y=31 vs 30) because the button and links have different padding. The nav gap is 36px (off-scale). |
| P7 | Menu overlay bottom row | The links use `my-2` and the select uses `py-2` plus a chevron. Instagram is at y=738 and USD at y=740, so they're off by 2px. |
| P8 | Contact | The Send button is 95px below the message field because the empty `min-h-6` alert sits between two `space-y-8` gaps. The form column ends at x=1236 instead of the 1240 gutter. |
| P9 | Cards | Name and price share a baseline ✓ and image→text is 16px on both ✓. The card's number column is 40px (2.5rem) wide, which leaves an awkward 48px indent before the name. |
| P10 | Grid | There's no 12-column overlay to check alignment. A dev-only toggle will be added. |
| P11 | Cart drawer | 20px and 32px gaps between image and text (`gap-5`, `md:gap-8`). The footer uses `pt-5` (20px). |

## 5. Contours

| # | Where | Problem |
|---|---|---|
| C1 | Border colours | There are three: `--color-line` (12% ink), `--color-line-strong` (50% ink, used on the size boxes) and solid ink (inputs, Send, Checkout). The spec says one style, but see Decision 2. |
| C2 | Size selector, selected state | It uses `box-shadow: inset 0 0 0 1px` on top of the border, which makes the border effectively **2px** and adds a shadow. |
| C3 | Size selector, unavailable state | Shown as muted text with `line-through` (“~~XS~~”). The spec asks for a thin diagonal strike across the box. |
| C4 | Size boxes | 48px tall. The spec range is 40–44px. |
| C5 | Inputs (newsletter, contact, notify me) | At rest the border is **solid ink**. On focus a `box-shadow` doubles it to 2px. The spec is a hairline at rest that turns ink on focus, with no shadow. |
| C6 | Button heights | Add to bag about 52px, Checkout about 53px, Send about 53px (`py-4.5` + border), mobile sticky bar about 63px. The spec is 44–48px, identical everywhere. |
| C7 | “Select a size” (disabled) | The ink fill at 40% opacity reads as a **muddy grey slab** (see `product-fold-1280.png`). It's the heaviest object in the buy box. |
| C8 | Hover transitions | Buttons and the size box border take **500ms**. The spec says 150–200ms. The underline-draw links are also 500ms (I'd keep those slower; they're a different gesture). |
| C9 | Focus outline | Currently `outline-offset: 4px`. The spec says 2–3px. The size box uses its own `outline-offset-4`. |
| C10 | Accordion +/− | Drawn at 10×10px, smaller than the 11–12px label beside it, and it sits 1px high. The stroke is 1px ✓. |
| C11 | Cart quantity −/+ | These are text glyphs at 13px, not 1px-stroke icons, so they look different from every other control. |
| C12 | Cart drawer scrollbar | Default OS scrollbar. Should be thin and discreet. |
| C13 | iOS | No explicit `appearance: none` / `border-radius: 0` on `input[type=email]`, `textarea` or `select`. Tailwind's preflight covers most of it, but iOS Safari still rounds email inputs unless `appearance` is reset. Unverified on a device; I'll add the reset. |
| C14 | Image edges | No seams or white boxes found at any width. The cut-outs sit cleanly on cream ✓. The About photos are rectangular greys (intended). |
| C15 | Hero menu icon | 28px with 1px stroke, so it reads thinner than the header's 24px icon. |

---

## Decisions I need from you before fixing

1. **Garment scale (S8).** Should both garments fill the same height in their frames? That would mean re-running the cut-outs through `scripts/prepare-images.mjs`: trim the transparent edges, then pad each to identical margins. The catch is that the jacket is genuinely the longer garment, so equal height slightly misrepresents proportion. Most lookbooks normalise anyway. **My recommendation: normalise.**
2. **Control borders (C1).** If the size boxes use the 12% `--color-line`, they drop below the 3:1 contrast WCAG requires for control outlines, and they become almost invisible on cream. **My recommendation:** keep one hairline (`--color-line`) for every divider, panel and edge, and keep a single second token for interactive outlines only (size boxes, inputs at rest). Otherwise Lighthouse accessibility may stay 90+, but it's a real usability regression.
3. **Serif statements that aren't headings (F8):** the About block paragraphs and the home closing statement. The spec table doesn't place them. **My recommendation:** `h2` size (24px desktop, 20px phone) in the serif. That's calm, and it reads as editorial text instead of a poster.
4. **Optical sizing (Q1).** `auto` makes large Bodoni headings noticeably finer than the current pinned value, and that value was tuned to sit next to the wordmark. I'll show both in `/dev/type` so you can see them, then apply your pick.
5. **Hero logo at wide screens (S1 + S11).** Once content is capped at 1440, should the hero logo's resting spot follow the container's left edge, or stay at the viewport gutter over the full-bleed video? The landing animation measures the slot, so it adapts either way. **My recommendation:** follow the container edge, so the logo travels in a straight vertical line on every screen.
6. **Footer logo (S13).** Shrink it to match the header (about 108px), or keep it larger as a sign-off at about 160px? **My recommendation: 160px.**

Not changing (per ground rules): routes, page structure, hero video and logo animation logic, cart and checkout code, colours.
