import type { Metadata } from "next";
import { site } from "./site";

/** Per-page metadata. Next does not merge nested openGraph objects, so each page states its own. */
export function pageMetadata(title: string | null, description: string, path: string, image = "/og/default.jpg"): Metadata {
  const full = title ? `${title} | ${site.name}` : site.name;
  const images = [{ url: image, width: 1200, height: 630, alt: full }];
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, type: "website", images },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}
