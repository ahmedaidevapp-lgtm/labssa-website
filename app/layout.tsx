import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Analytics } from "@/components/layout/Analytics";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { Providers } from "@/components/providers";
import { BgToggle } from "@/components/ui/BgToggle";
import { GridOverlay } from "@/components/ui/GridOverlay";
import { displayFace, sansFace } from "@/lib/fonts";
import { pageMetadata } from "@/lib/metadata";
import { COOKIES, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata(null, site.description, "/"),
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

/** Applies saved currency and consent state before first paint, so nothing flashes or jumps. */
const boot = `(function(){var d=document.documentElement,c=document.cookie;
if(/(?:^|; )${COOKIES.region}=EU/.test(c))d.dataset.currency="EUR";
if(!/(?:^|; )${COOKIES.consent}=/.test(c))d.dataset.consent="pending"})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${displayFace.variable} ${sansFace.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <Providers>
          <a href="#main" className="label sr-only z-[110] bg-ink text-bg focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:px-4 focus:py-3">
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <MenuOverlay />
          <CartDrawer />
          <CookieBanner />
          <Analytics />
          {process.env.NODE_ENV === "development" && <><BgToggle /><GridOverlay /></>}
        </Providers>
      </body>
    </html>
  );
}
