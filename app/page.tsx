import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { ProductPair } from "@/components/product/ProductPair";
import { commerce } from "@/lib/commerce";

export default async function HomePage() {
  const products = await commerce.getProducts();
  return (
    <>
      {/* The products ride in with the intro, so they are already on screen when the logo lands. */}
      <Hero>
        <Intro />
        <ProductPair products={products.slice(0, 2)} />
      </Hero>
      <section className="px-gutter py-[14svh] text-center md:py-[18svh]">
        {/* PLACEHOLDER COPY */}
        <p className="mx-auto max-w-(--measure) font-display text-h2">
          We make very few things, and take our time with each. A piece earns its place when there is nothing left to add, and nothing left to take away.
        </p>
        <Link href="/about" className="label drawn mt-10 inline-block">Read more<span className="sr-only"> about LABSSA</span></Link>
      </section>
    </>
  );
}
