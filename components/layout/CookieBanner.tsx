"use client";
import Link from "next/link";
import { setConsent } from "./consent";

/** Server-rendered and shown by CSS only while html[data-consent="pending"] (set before first paint). */
export function CookieBanner() {
  return (
    <section aria-label="Cookie consent" className="consent fixed inset-x-0 bottom-0 z-[60] box-content h-(--banner-h) border-t border-line bg-bg pb-[env(safe-area-inset-bottom)]">
      <div className="px-gutter flex h-full text-small flex-col justify-center gap-1 md:flex-row md:items-center md:justify-between md:gap-8">
        <p>
          We use essential cookies, and analytics only if you agree.{" "}
          <Link href="/privacy" className="drawn">Privacy</Link>
        </p>
        <div className="flex gap-8">
          <button type="button" className="label draw py-2" onClick={() => setConsent("declined")}>Decline</button>
          <button type="button" className="label draw py-2" onClick={() => setConsent("accepted")}>Accept</button>
        </div>
      </div>
    </section>
  );
}
