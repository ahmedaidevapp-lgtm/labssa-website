import { ProductPair } from "@/components/product/ProductPair";
import { commerce } from "@/lib/commerce";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Shop", "The first LABSSA collection: two pieces.", "/shop");

export default async function ShopPage() {
  const products = await commerce.getProducts();
  return (
    <div className="pt-header pb-(--section)">
      <h1 className="label px-gutter py-8 font-sans md:py-12">Collection 01</h1>
      <ProductPair products={products} eager />
    </div>
  );
}
