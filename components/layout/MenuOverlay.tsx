"use client";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useStore } from "@/components/providers/store";
import { CloseIcon } from "@/components/ui/icons";
import { CurrencySelect } from "@/components/ui/CurrencySelect";
import { Modal } from "@/components/ui/Modal";
import { overlayNav, site } from "@/lib/site";

export function MenuOverlay() {
  const { panel, closePanel } = useStore();
  return (
    <Modal open={panel === "menu"} onClose={closePanel} label="Menu" variant="full" className="flex flex-col overflow-y-auto">
      <div className="px-gutter flex h-(--header-h) shrink-0 items-center justify-between">
        <Link href="/" onClick={closePanel} aria-label={`${site.name}, home`} className="block w-(--header-logo-w)">
          <Logo className="block w-full" />
        </Link>
        <button type="button" onClick={closePanel} aria-label="Close menu" className="-m-3 p-3"><CloseIcon /></button>
      </div>
      <nav aria-label="Menu" className="px-gutter flex flex-1 flex-col justify-center py-10">
        <ul className="space-y-2">
          {overlayNav.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={closePanel} className="draw font-display text-display">{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="px-gutter flex flex-wrap items-center gap-x-8 gap-y-1 text-small pb-[max(var(--gutter),env(safe-area-inset-bottom))]">
        <a href={site.instagram} target="_blank" rel="noreferrer" className="draw my-2">Instagram</a>
        <Link href="/shipping-returns" onClick={closePanel} className="draw my-2">Shipping & Returns</Link>
        <CurrencySelect id="currency-menu" />
      </div>
    </Modal>
  );
}
