import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { commerceMode } from "@/lib/commerce";
export const metadata: Metadata = { title: { absolute: "Mock checkout | LABSSA" }, robots: { index: false } };

/** Stands in for Shopify's hosted checkout while COMMERCE_MODE=mock. */
export default function MockCheckoutPage() {
  if (commerceMode !== "mock") notFound();
  return (
    <div className="pt-header px-gutter flex min-h-svh flex-col justify-center pb-24">
      <p className="label">Mock mode</p>
      <h1 className="mt-4 max-w-[18ch] text-hero">Checkout opens on Shopify from here.</h1>
      <p className="mt-8 max-w-(--measure)">No order has been placed. Once the store is connected, this step is Shopify’s hosted checkout.</p>
      <Link href="/shop" className="label drawn mt-10 self-start">Back to the shop</Link>
    </div>
  );
}
