"use client";
import Link from "next/link";
import { subscribe } from "@/app/actions";
import { EmailForm } from "@/components/forms/EmailForm";
import { Logo } from "@/components/Logo";
import { CurrencySelect } from "@/components/ui/CurrencySelect";
import { footerNav, site } from "@/lib/site";
import { reopenConsent } from "./consent";

export function Footer() {
  return (
    <footer className="px-gutter text-small border-t border-line pt-(--section)" style={{ paddingBottom: "calc(var(--pad) + var(--banner-h))" }}>
      <div className="grid gap-12 md:grid-cols-12 md:gap-x-(--grid-gap)">
        <div className="md:col-span-5 lg:col-span-4">
          <h2 className="label mb-4 font-sans">Newsletter</h2>
          <EmailForm id="newsletter" action={subscribe} label="Email address" submitLabel="Subscribe to the newsletter" />
        </div>
        <nav aria-label="Footer" className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
          <ul className="grid grid-cols-2 gap-x-(--grid-gap) gap-y-2">
            {footerNav.map((l) => (
              <li key={l.href}><Link href={l.href} className="draw inline-block py-1">{l.label}</Link></li>
            ))}
            <li><a href={site.instagram} target="_blank" rel="noreferrer" className="draw inline-block py-1">Instagram</a></li>
          </ul>
        </nav>
      </div>
      <div className="mt-16 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mt-24">
        <Link href="/" aria-label={`${site.name}, home`} className="block w-(--footer-logo-w)"><Logo className="block w-full" /></Link>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-1">
          <CurrencySelect id="currency-footer" />
          <button type="button" className="draw py-2" onClick={reopenConsent}>Cookie settings</button>
          <p suppressHydrationWarning>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
