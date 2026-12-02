import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

/**
 * The large two-up used on Home and Shop. It takes a plain list, so a filter can be placed above it
 * (filter the array in the page) once the catalogue grows.
 */
export function ProductPair({ products, eager }: { products: Product[]; eager?: boolean }) {
  return (
    <ul className="px-gutter grid gap-x-(--grid-gap) gap-y-20 md:grid-cols-2">
      {products.map((p) => (
        <li key={p.handle}>
          <ProductCard product={p} eager={eager} sizes="(min-width: 90rem) 672px, (min-width: 48rem) 48vw, 92vw" />
        </li>
      ))}
    </ul>
  );
}
