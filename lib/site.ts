export const site = {
  name: "LABSSA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description: "LABSSA. First collection: two pieces.",
  // TODO: replace with the real address and profile before launch.
  email: "hello@labssa.example",
  instagram: "https://www.instagram.com/",
} as const;

export const mainNav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const overlayNav = [...mainNav, { href: "/faq", label: "FAQ" }] as const;

export const footerNav = [
  ...overlayNav,
  { href: "/shipping-returns", label: "Shipping & Returns" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

export const COOKIES = { cart: "labssa_cart", region: "labssa_region", consent: "labssa_consent" } as const;
