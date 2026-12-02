import Image from "next/image";
import Link from "next/link";
import { notifyMe } from "@/app/actions";
import { EmailForm } from "@/components/forms/EmailForm";
import { Price } from "@/components/ui/Price";
import type { Product } from "@/lib/types";

type Props = { product: Product; sizes: string; eager?: boolean; headingLevel?: "h2" | "h3" };

/**
 * IMAGE BACKGROUNDS: the frame has no color of its own, so it always matches the page (--color-bg).
 * That only works because the photos are transparent cut-outs (npm run images). A new studio photo
 * on white or grey would show as a box on cream: run it through that script first, or edit it onto
 * the chosen page color before uploading it, including to Shopify.
 */
export function ProductCard({ product, sizes, eager, headingLevel: H = "h2" }: Props) {
  const [front, back] = product.images;
  const soldOut = product.sizes.every((s) => !s.available);
  return (
    <article>
      <Link href={`/products/${product.handle}`} className="group block">
        <div className="relative aspect-4/5 max-h-(--card-max-h) w-full overflow-hidden">
          {front && (
            <Image
              src={front.src} alt={front.alt} fill sizes={sizes} quality={85}
              {...(eager ? { loading: "eager" as const } : {})}
              className={`frame-img transition-opacity duration-700 ease-quiet ${back ? "[@media(hover:hover)]:group-hover:opacity-0" : ""}`}
            />
          )}
          {back && (
            // Hidden until hover, so it is decorative for assistive tech and skipped on touch screens.
            <Image
              src={back.src} alt="" fill sizes={sizes} quality={85}
              className="frame-img hidden opacity-0 transition-opacity duration-700 ease-quiet [@media(hover:hover)]:block [@media(hover:hover)]:group-hover:opacity-100"
            />
          )}
        </div>
        <div className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-2 pt-4">
          <span className="label tabular-nums">{product.number}</span>
          <H className="text-statement">{product.title}</H>
          <p className="text-ui">{soldOut ? "Sold out" : <Price usd={product.priceUSD} eur={product.priceEUR} />}</p>
        </div>
      </Link>
      {soldOut && (
        <div className="mt-4 max-w-sm pl-12">
          <p className="label mb-1">Sold out — notify me</p>
          <EmailForm id={`notify-${product.handle}`} action={notifyMe} label="Email address"
            submitLabel={`Notify me when ${product.title} is back`} hidden={{ handle: product.handle }} />
        </div>
      )}
    </article>
  );
}
