import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: { absolute: "Page not found | LABSSA" }, robots: { index: false } };

export default function NotFound() {
  return (
    <div className="pt-header px-gutter flex min-h-svh flex-col justify-center pb-24">
      <p className="label">404</p>
      <h1 className="mt-4 max-w-[14ch] text-hero">This page isn’t part of the collection.</h1>
      <Link href="/shop" className="label drawn mt-10 self-start">Shop the two that are</Link>
    </div>
  );
}
