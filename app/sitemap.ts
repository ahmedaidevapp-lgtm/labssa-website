import type { MetadataRoute } from "next";
import { commerce } from "@/lib/commerce";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/shop", "/about", "/contact", "/faq", "/shipping-returns", "/privacy", "/terms"];
  const products = (await commerce.getProducts()).map((p) => `/products/${p.handle}`);
  return [...pages, ...products].map((path) => ({ url: `${site.url}${path}` }));
}
