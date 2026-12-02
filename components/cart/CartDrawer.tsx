"use client";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/providers/store";
import { CloseIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { formatMoney } from "@/lib/money";
import { MAX_QUANTITY } from "@/lib/types";

export function CartDrawer() {
  const { cart, pending, error, setQuantity, panel, closePanel } = useStore();
  const lines = cart?.lines ?? [];

  const change = (id: string, quantity: number) => {
    void setQuantity(id, quantity).then(() => {
      // The focused control may be gone (removed line): keep keyboard focus inside the drawer.
      requestAnimationFrame(() => {
        if (document.activeElement === document.body) document.getElementById("cart-close")?.focus();
      });
    });
  };

  return (
    // Full screen on phones; half the page from tablet up, stopping at half the 1440 container (720px).
    <Modal open={panel === "cart"} onClose={closePanel} label="Shopping bag" variant="right"
      className="flex w-full flex-col md:w-[min(50%,calc(var(--container-max)/2))]">
      <div className="px-pad flex h-(--header-h) shrink-0 items-center justify-between border-b border-line">
        <h2 className="label font-sans">Bag ({cart?.quantity ?? 0})</h2>
        <button id="cart-close" type="button" onClick={closePanel} aria-label="Close bag" className="-m-3 p-3"><CloseIcon /></button>
      </div>

      <p role="status" aria-live="polite" className={error ? "px-pad border-b border-line py-3" : "sr-only"}>
        {error ?? (cart ? `${cart.quantity} in your bag` : "")}
      </p>

      {lines.length === 0 ? (
        <div className="px-pad flex flex-1 flex-col items-start justify-center gap-6 pb-(--header-h)">
          <p className="font-display text-h1">Your bag is empty.</p>
          <Link href="/shop" onClick={closePanel} className="label drawn">Shop</Link>
        </div>
      ) : (
        <>
          <ul className="px-pad thin-scroll flex-1 overflow-y-auto overscroll-contain">
            {lines.map((l) => (
              <li key={l.id} className="grid grid-cols-[6.5rem_1fr] gap-6 border-b border-line py-6 last:border-0 md:grid-cols-[9rem_1fr] md:gap-8">
                <Link href={`/products/${l.handle}`} onClick={closePanel} className="relative block aspect-4/5" tabIndex={-1} aria-hidden="true">
                  <Image src={l.image.src} alt="" fill sizes="(min-width: 48rem) 9rem, 6.5rem" className="frame-img" />
                </Link>
                <div className="flex flex-col">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-h2">
                      <Link href={`/products/${l.handle}`} onClick={closePanel}>{l.title}</Link>
                    </h3>
                    <p className="text-small tabular-nums">{formatMoney(l.unitPrice, cart!.currency)}</p>
                  </div>
                  <p className="mt-1 text-small text-muted">{[l.color, l.size].filter(Boolean).join(", ")}</p>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <div className="-ml-3 flex items-center" role="group" aria-label={`Quantity of ${l.title}, size ${l.size}`}>
                      <button type="button" className="flex size-10 items-center justify-center disabled:opacity-40" disabled={l.quantity <= 1}
                        aria-disabled={pending} aria-label="Decrease quantity" onClick={() => !pending && change(l.id, l.quantity - 1)}><MinusIcon /></button>
                      <span className="w-6 text-center text-small tabular-nums">{l.quantity}</span>
                      <button type="button" className="flex size-10 items-center justify-center disabled:opacity-40" disabled={l.quantity >= MAX_QUANTITY}
                        aria-disabled={pending} aria-label="Increase quantity" onClick={() => !pending && change(l.id, l.quantity + 1)}><PlusIcon /></button>
                    </div>
                    <button type="button" className="label drawn" aria-disabled={pending}
                      aria-label={`Remove ${l.title}, size ${l.size}`} onClick={() => !pending && change(l.id, 0)}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="px-pad shrink-0 border-t border-line pt-6 pb-[max(var(--pad),env(safe-area-inset-bottom))]">
            <div className="flex items-baseline justify-between">
              <span className="label">Subtotal</span>
              <span className={`text-body tabular-nums transition-opacity duration-500 ${pending ? "opacity-50" : ""}`}>
                {formatMoney(cart!.subtotal, cart!.currency)}
              </span>
            </div>
            <p className="mt-1 text-small text-muted">Shipping and taxes calculated at checkout</p>
            {/* Shopify's hosted checkout: a normal navigation, the site never handles card data. */}
            <a href={cart!.checkoutUrl} className="label btn mt-6 border border-ink hover:bg-ink hover:text-bg">
              Checkout
            </a>
          </div>
        </>
      )}
    </Modal>
  );
}
