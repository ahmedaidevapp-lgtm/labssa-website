import { notFound } from "next/navigation";
import { BuyBox } from "@/components/product/BuyBox";
import { Gallery } from "@/components/product/Gallery";
import { ProductCard } from "@/components/product/ProductCard";
import { Price } from "@/components/ui/Price";
import { commerce } from "@/lib/commerce";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

type Params = { params: Promise<{ handle: string }> };

export async function generateStaticParams() {
  return (await commerce.getProducts()).map(({ handle }) => ({ handle }));
}

export async function generateMetadata({ params }: Params) {
  const product = await commerce.getProduct((await params).handle);
  if (!product) return {};
  // Mock products have local share images; Shopify products use the first photo.
  const image = product.images[0]?.src.startsWith("http") ? product.images[0].src : `/og/${product.handle}.jpg`;
  return pageMetadata(product.title, product.shortDescription, `/products/${product.handle}`, image);
}

export default async function ProductPage({ params }: Params) {
  const { handle } = await params;
  const products = await commerce.getProducts();
  const product = products.find((p) => p.handle === handle);
  if (!product) notFound();
  const other = products.find((p) => p.handle !== handle);

  const url = `${site.url}/products/${product.handle}`;
  const available = product.sizes.some((s) => s.available);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.shortDescription || product.description,
    image: product.images.map((i) => new URL(i.src, site.url).href),
    color: product.color,
    brand: { "@type": "Brand", name: site.name },
    offers: [[product.priceUSD, "USD"], [product.priceEUR, "EUR"]].map(([price, priceCurrency]) => ({
      "@type": "Offer", price, priceCurrency, url,
      availability: `https://schema.org/${available ? "InStock" : "OutOfStock"}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="pt-header md:px-gutter md:grid md:grid-cols-12 md:gap-x-(--grid-gap)">
        {/* On the 12-column grid: photos 7 columns, buy box 5. */}
        <div className="md:col-span-7 md:pt-12"><Gallery images={product.images} title={product.title} /></div>
        <div className="px-gutter pb-16 pt-8 md:col-span-5 md:px-0 md:pt-0">
          <div className="md:sticky md:top-(--header-h) md:py-12">
            <p className="label tabular-nums">{product.number}</p>
            <h1 className="mt-2 text-h1">{product.title}</h1>
            <p className="mt-2 text-small"><Price usd={product.priceUSD} eur={product.priceEUR} /></p>
            {product.shortDescription && <p className="mt-6 max-w-(--measure)">{product.shortDescription}</p>}
            {product.color && <p className="mt-4">Color — {product.color}</p>}
            <BuyBox key={product.handle} product={product} />
          </div>
        </div>
      </article>
      {other && (
        // Same two-column grid as Shop, so the card is the same size as everywhere else.
        <section className="px-gutter grid gap-x-(--grid-gap) border-t border-line py-(--section) md:grid-cols-2" aria-labelledby="also">
          <h2 id="also" className="label mb-8 font-sans">Also in the collection</h2>
          <ProductCard product={other} sizes="(min-width: 90rem) 672px, (min-width: 48rem) 48vw, 92vw" headingLevel="h3" />
        </section>
      )}
    </>
  );
}
