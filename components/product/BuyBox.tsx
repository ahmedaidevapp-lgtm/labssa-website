"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { notifyMe } from "@/app/actions";
import { EmailForm } from "@/components/forms/EmailForm";
import { useStore } from "@/components/providers/store";
import { Price } from "@/components/ui/Price";
import type { Product } from "@/lib/types";
import { SizeGuidePanel } from "./SizeGuidePanel";

export function BuyBox({ product }: { product: Product }) {
  const { add, pending, error } = useStore();
  const [variantId, setVariantId] = useState<string | null>(null);
  const [guide, setGuide] = useState(false);
  const [bar, setBar] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const sizes = useRef<HTMLFieldSetElement>(null);
  const soldOut = product.sizes.every((s) => !s.available);
  const hasGuide = product.sizeGuide.rows.length > 0;

  // Mobile bar: only once the main button has been scrolled past (not before reaching it).
  useEffect(() => {
    if (!button.current) return;
    // The root is stretched far below the screen, so "not intersecting" can only mean "scrolled past".
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting), { rootMargin: "0px 0px 20000px 0px" });
    io.observe(button.current);
    return () => io.disconnect();
  }, []);

  const submit = () => {
    if (variantId && !pending) void add(variantId);
  };
  const barAction = () => {
    if (variantId) return submit();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sizes.current?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
    sizes.current?.querySelector<HTMLInputElement>("input:not(:disabled)")?.focus({ preventScroll: true });
  };

  return (
    <>
      {soldOut ? (
        <div className="mt-8">
          <p className="label mb-2">Sold out — notify me</p>
          <EmailForm id="notify-product" action={notifyMe} label="Email address"
            submitLabel={`Notify me when ${product.title} is back`} hidden={{ handle: product.handle }} />
        </div>
      ) : (
        <>
          <fieldset ref={sizes} className="mt-8">
            <legend className="sr-only">Size</legend>
            <div className="mb-3 flex items-baseline justify-between">
              <span className="label" aria-hidden="true">Size</span>
              {hasGuide && <button type="button" className="label drawn" aria-haspopup="dialog" onClick={() => setGuide(true)}>Size guide</button>}
            </div>
            {/* Equal boxes, equal gaps. Selected: ink fill. Sold out: a thin diagonal strike. */}
            <div className="grid grid-flow-col auto-cols-fr gap-2">
              {product.sizes.map((s) => (
                <label key={s.variantId} className={`relative flex h-11 items-center justify-center border border-line-strong transition-colors duration-200 ease-quiet has-checked:border-ink has-checked:bg-ink has-checked:text-bg has-focus-visible:outline has-focus-visible:outline-offset-3 has-focus-visible:outline-ink ${s.available ? "cursor-pointer hover:border-ink" : "strike cursor-not-allowed text-muted"}`}>
                  <input type="radio" name="size" value={s.variantId} className="absolute size-full cursor-[inherit] appearance-none rounded-none opacity-0"
                    checked={variantId === s.variantId} disabled={!s.available} onChange={() => setVariantId(s.variantId)} />
                  <span className="label [text-box:trim-both_cap_alphabetic]">{s.label}</span>
                  {!s.available && <span className="sr-only">, sold out</span>}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            ref={button} type="button" onClick={submit} disabled={!variantId} aria-disabled={!variantId || pending}
            className="label btn mt-6 w-full border border-ink bg-ink text-bg enabled:hover:opacity-80 disabled:cursor-not-allowed disabled:border-line-strong disabled:bg-transparent disabled:text-muted"
          >
            {variantId ? "Add to bag" : "Select a size"}
          </button>
          <p role="status" className="min-h-12 pt-2 text-small">{error}</p>
          <div
            className={`fixed inset-x-0 z-30 flex items-center gap-4 border-t border-line bg-bg px-(--gutter) pt-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[transform,opacity,visibility] duration-500 ease-quiet md:hidden ${bar ? "" : "invisible translate-y-full opacity-0"}`}
            style={{ bottom: "var(--banner-h)" }}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate">{product.title}</p>
              <p className="text-small text-muted"><Price usd={product.priceUSD} eur={product.priceEUR} /></p>
            </div>
            <button type="button" onClick={barAction} aria-disabled={pending} className="label btn shrink-0 border border-ink bg-ink px-6 text-bg hover:opacity-80">
              {variantId ? "Add to bag" : "Select a size"}
            </button>
          </div>
        </>
      )}

      <div className={`border-t border-line ${soldOut ? "mt-12" : ""}`}>
        <Row title="Description" open><p>{product.description}</p></Row>
        {product.materials.length > 0 && (
          <Row title="Materials & Composition">
            <dl className="grid grid-cols-[7.5rem_1fr] gap-y-2">
              {product.materials.map((m) => (
                <div key={m.label} className="contents"><dt className="text-muted">{m.label}</dt><dd>{m.value}</dd></div>
              ))}
            </dl>
          </Row>
        )}
        {product.fit && (
          <Row title="Fit & Sizing">
            <p>{product.fit}</p>
            {hasGuide && <button type="button" className="drawn mt-4" aria-haspopup="dialog" onClick={() => setGuide(true)}>Size guide</button>}
          </Row>
        )}
        {product.care.length > 0 && (
          <Row title="Care"><ul className="space-y-1">{product.care.map((c) => <li key={c}>{c}</li>)}</ul></Row>
        )}
        <Row title="Shipping & Returns">
          {/* PLACEHOLDER — replace before launch */}
          <p>[PLACEHOLDER — replace before launch] We ship to the United States and Europe. Unworn pieces can be returned.</p>
          <Link href="/shipping-returns" className="drawn mt-4 inline-block">Shipping & Returns</Link>
        </Row>
      </div>

      {hasGuide && <SizeGuidePanel guide={product.sizeGuide} title={product.title} open={guide} onClose={() => setGuide(false)} />}
    </>
  );
}

/** Native exclusive accordion: a shared `name` keeps one open at a time. */
function Row({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details name="product-info" open={open} className="group border-b border-line">
      <summary className="flex list-none items-center justify-between py-4">
        <h2 className="label font-sans">{title}</h2>
        {/* 12px plus that becomes a minus: 1px lines on whole pixels, centred on the label. */}
        <span aria-hidden="true" className="relative size-3 shrink-0 before:absolute before:inset-x-0 before:top-1.5 before:h-px before:bg-ink after:absolute after:inset-y-0 after:left-1.5 after:w-px after:bg-ink after:transition-transform after:duration-200 group-open:after:scale-y-0" />
      </summary>
      <div className="reveal max-w-(--measure) pb-6 pr-8 text-small">{children}</div>
    </details>
  );
}
