import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Price } from "@/components/ui/Price";
import { cormorant, instrument, interTight } from "@/lib/fonts.dev";
import { products } from "@/lib/products.mock";

/**
 * TEMPORARY, development only: the real site content in each candidate font pairing.
 * Pick one, apply it in lib/fonts.ts + --font-display / --font-sans, then delete app/dev/type and
 * lib/fonts.dev.ts. It is a 404 in production unless built with LABSSA_DEV_PAGES=1.
 */
export const metadata: Metadata = { title: "Type pairings (dev)", robots: { index: false } };

type Pairing = { id: string; name: string; note: string; style: CSSProperties };
const PAIRINGS: Pairing[] = [
  {
    id: "A-pinned", name: "A · Bodoni Moda + Inter, optical size pinned (as it was)",
    note: "Before this step: every heading drawn from the 24pt master, whatever its size.",
    style: { fontVariationSettings: '"opsz" 24' },
  },
  {
    id: "A", name: "A · Bodoni Moda + Inter, optical sizing auto (live now)",
    note: "Hairlines and contrast follow the rendered size. The current site setting.",
    style: {},
  },
  {
    id: "B", name: "B · Cormorant Garamond 500 + Inter Tight",
    note: "Softer, calligraphic serif; medium weight keeps it from looking thin.",
    style: { "--font-display": "var(--face-cormorant), serif", "--font-sans": "var(--face-inter-tight), sans-serif", "--display-weight": 500 } as CSSProperties,
  },
  {
    id: "C", name: "C · Instrument Serif + Inter Tight",
    note: "Condensed, contemporary display serif; one weight only (400).",
    style: { "--font-display": "var(--face-instrument), serif", "--font-sans": "var(--face-inter-tight), sans-serif" } as CSSProperties,
  },
];

// A production build hides it unless built with LABSSA_DEV_PAGES=1 (e.g. for a private preview).
const hidden = process.env.NODE_ENV === "production" && process.env.LABSSA_DEV_PAGES !== "1";

export default function TypePage() {
  if (hidden) notFound();
  const p = products[0];
  return (
    <div className={`pt-header px-gutter pb-32 ${cormorant.variable} ${instrument.variable} ${interTight.variable}`}>
      <p className="label py-12">Dev · type pairings · real content at real sizes</p>
      <div className="grid gap-x-(--grid-gap) gap-y-24 lg:grid-cols-2">
        {PAIRINGS.map((x) => (
          <section key={x.id} style={x.style} className="border-t border-line pt-8 font-sans" aria-label={x.name}>
            <p className="label">{x.name}</p>
            <p className="mt-2 text-small text-muted">{x.note}</p>

            <div className="mt-12 flex items-center justify-between">
              <Logo className="block w-(--header-logo-w)" />
              <nav className="flex gap-8">
                {["Shop", "About", "Contact", "Cart (1)"].map((l) => <span key={l} className="label">{l}</span>)}
              </nav>
            </div>

            <h2 className="mt-16 text-display">First collection.<br />Two pieces.</h2>

            <p className="label mt-16 tabular-nums">{p.number}</p>
            <h1 className="mt-2 text-h1">{p.title}</h1>
            <p className="mt-2 text-small"><Price usd={p.priceUSD} eur={p.priceEUR} /></p>
            <p className="mt-6 max-w-(--measure)">{p.description}</p>

            <div className="mt-8 flex">
              {p.sizes.map((s) => (
                <span key={s.label} className="label -ml-px flex h-11 flex-1 items-center justify-center border border-line-strong first:ml-0">{s.label}</span>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <span className="label flex h-12 items-center justify-center bg-ink text-bg">Add to bag</span>
              <span className="label flex h-12 items-center justify-center border border-ink">Checkout</span>
            </div>

            <div className="mt-12 grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-2">
              <span className="label tabular-nums">02</span>
              <h3 className="text-h2">{products[1].title}</h3>
              <span className="text-small"><Price usd={products[1].priceUSD} eur={products[1].priceEUR} /></span>
            </div>
            <p className="mt-8 font-display text-h2 max-w-(--measure)">
              We make very few things, and take our time with each. A piece earns its place when there is nothing left to add.
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
