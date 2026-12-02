import "server-only";
import { currencyOf, type Cart, type Commerce, type Currency, type Product, type Region, type SizeGuide } from "./types";

/**
 * Shopify Storefront API implementation of the Commerce interface.
 *
 * Store setup it expects:
 *  - Product options named "Size" and "Color"
 *  - Product metafields in the namespace "labssa", with Storefront access enabled:
 *      number (text) · short_description (text) · fit (multi-line text)
 *      materials (JSON [{label,value}]) · care (JSON ["…"]) · size_guide (JSON, see SizeGuide in types.ts)
 *  - Shopify Markets: a USD market (US) and a EUR market containing SHOPIFY_EUR_COUNTRY
 */
const REVALIDATE_SECONDS = 300;

function config() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  if (!domain || !token)
    throw new Error("COMMERCE_MODE=shopify needs SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN");
  const version = process.env.SHOPIFY_API_VERSION || "2026-07";
  return {
    url: `https://${domain}/api/${version}/graphql.json`,
    // Private (server) tokens start with shpat_; public tokens use a different header.
    auth: {
      [token.startsWith("shpat_") ? "Shopify-Storefront-Private-Token" : "X-Shopify-Storefront-Access-Token"]: token,
    },
  };
}

const countryOf = (region: Region) => (region === "EU" ? process.env.SHOPIFY_EUR_COUNTRY || "FR" : "US");

async function request<T>(query: string, variables: Record<string, unknown>, cached = false): Promise<T> {
  const { url, auth } = config();
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...auth },
    body: JSON.stringify({ query, variables }),
    ...(cached ? { next: { revalidate: REVALIDATE_SECONDS, tags: ["products"] } } : { cache: "no-store" as const }),
  });
  if (!res.ok) throw new Error(`Shopify responded ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(`Shopify: ${json.errors.map((e: { message: string }) => e.message).join("; ")}`);
  return json.data as T;
}

/* ── Queries ─────────────────────────────────────────────────────────────── */

const IMAGE = `url altText width height`;

const PRODUCT = `
  fragment ProductFields on Product {
    handle title description
    images(first: 6) { nodes { ${IMAGE} } }
    variants(first: 50) {
      nodes { id availableForSale selectedOptions { name value } price { amount currencyCode } }
    }
    metafields(identifiers: [
      { namespace: "labssa", key: "number" }
      { namespace: "labssa", key: "short_description" }
      { namespace: "labssa", key: "materials" }
      { namespace: "labssa", key: "fit" }
      { namespace: "labssa", key: "care" }
      { namespace: "labssa", key: "size_guide" }
    ]) { key value }
  }`;

export const PRODUCTS_QUERY = `
  query Products($country: CountryCode!) @inContext(country: $country) {
    products(first: 50, sortKey: CREATED_AT) { nodes { ...ProductFields } }
  } ${PRODUCT}`;

const CART = `
  fragment CartFields on Cart {
    id checkoutUrl totalQuantity
    cost { subtotalAmount { amount currencyCode } }
    lines(first: 100) {
      nodes {
        id quantity
        cost { amountPerQuantity { amount currencyCode } }
        merchandise {
          ... on ProductVariant {
            id selectedOptions { name value } image { ${IMAGE} }
            product { handle title featuredImage { ${IMAGE} } }
          }
        }
      }
    }
  }`;

export const CART_QUERY = `query Cart($id: ID!) { cart(id: $id) { ...CartFields } } ${CART}`;
export const CART_CREATE = `
  mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) { cart { ...CartFields } userErrors { message } }
  } ${CART}`;
export const LINES_ADD = `
  mutation LinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ...CartFields } userErrors { message } }
  } ${CART}`;
export const LINES_UPDATE = `
  mutation LinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ...CartFields } userErrors { message } }
  } ${CART}`;
export const BUYER_UPDATE = `
  mutation BuyerUpdate($cartId: ID!, $buyerIdentity: CartBuyerIdentityInput!) {
    cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: $buyerIdentity) { cart { ...CartFields } userErrors { message } }
  } ${CART}`;

/* ── Response shapes ─────────────────────────────────────────────────────── */

type Money = { amount: string; currencyCode: string };
type Img = { url: string; altText: string | null; width: number | null; height: number | null };
type Option = { name: string; value: string };
type SProduct = {
  handle: string; title: string; description: string;
  images: { nodes: Img[] };
  variants: { nodes: { id: string; availableForSale: boolean; selectedOptions: Option[]; price: Money }[] };
  metafields: ({ key: string; value: string } | null)[];
};
type SCart = {
  id: string; checkoutUrl: string; totalQuantity: number;
  cost: { subtotalAmount: Money };
  lines: { nodes: {
    id: string; quantity: number; cost: { amountPerQuantity: Money };
    merchandise: { id: string; selectedOptions: Option[]; image: Img | null; product: { handle: string; title: string; featuredImage: Img | null } };
  }[] };
};
type Payload = { cart: SCart | null; userErrors: { message: string }[] };

/* ── Mapping ─────────────────────────────────────────────────────────────── */

const option = (opts: Option[], name: string) =>
  opts.find((o) => o.name.toLowerCase() === name)?.value;

const image = (img: Img | null | undefined, alt: string) => ({
  src: img?.url ?? "", alt: img?.altText || alt, width: img?.width ?? 1600, height: img?.height ?? 2000,
});

function json<T>(value: string | undefined, fallback: T): T {
  if (!value) return fallback;
  try { return JSON.parse(value) as T; } catch { return fallback; }
}

function priceIn(p: SProduct, currency: Currency) {
  const price = p.variants.nodes[0]?.price;
  if (price && price.currencyCode !== currency)
    console.warn(`[shopify] ${p.handle}: expected ${currency}, got ${price.currencyCode}. Check Shopify Markets.`);
  return Number(price?.amount ?? 0);
}

function toProduct(us: SProduct, eu: SProduct, index: number): Product {
  const meta = Object.fromEntries(us.metafields.filter((m) => m !== null).map((m) => [m.key, m.value]));
  const first = us.variants.nodes[0];
  return {
    handle: us.handle,
    number: meta.number ?? String(index + 1).padStart(2, "0"),
    title: us.title,
    shortDescription: meta.short_description ?? "",
    description: us.description,
    priceUSD: priceIn(us, "USD"),
    priceEUR: priceIn(eu, "EUR"),
    color: (first && option(first.selectedOptions, "color")) ?? "",
    sizes: us.variants.nodes.map((v) => ({
      label: option(v.selectedOptions, "size") ?? "One size", available: v.availableForSale, variantId: v.id,
    })),
    images: us.images.nodes.map((i) => image(i, us.title)),
    materials: json(meta.materials, []),
    fit: meta.fit ?? "",
    care: json(meta.care, []),
    sizeGuide: json<SizeGuide>(meta.size_guide, { columns: [], rows: [] }),
  };
}

function toCart(c: SCart): Cart {
  return {
    id: c.id,
    checkoutUrl: c.checkoutUrl,
    quantity: c.totalQuantity,
    currency: c.cost.subtotalAmount.currencyCode === "EUR" ? "EUR" : "USD",
    subtotal: Number(c.cost.subtotalAmount.amount),
    lines: c.lines.nodes.map((l) => ({
      id: l.id, variantId: l.merchandise.id, quantity: l.quantity,
      handle: l.merchandise.product.handle, title: l.merchandise.product.title,
      size: option(l.merchandise.selectedOptions, "size") ?? "",
      color: option(l.merchandise.selectedOptions, "color") ?? "",
      unitPrice: Number(l.cost.amountPerQuantity.amount),
      image: image(l.merchandise.image ?? l.merchandise.product.featuredImage, l.merchandise.product.title),
    })),
  };
}

function unwrap(p: Payload): Cart {
  if (p.userErrors.length) throw new Error(p.userErrors.map((e) => e.message).join("; "));
  if (!p.cart) throw new Error("Shopify returned no cart");
  return toCart(p.cart);
}

async function fetchProducts(): Promise<Product[]> {
  type R = { products: { nodes: SProduct[] } };
  const [us, eu] = await Promise.all([
    request<R>(PRODUCTS_QUERY, { country: countryOf("US") }, true),
    request<R>(PRODUCTS_QUERY, { country: countryOf("EU") }, true),
  ]);
  return us.products.nodes.map((p, i) =>
    toProduct(p, eu.products.nodes.find((e) => e.handle === p.handle) ?? p, i));
}

async function getCart(cartId: string) {
  const { cart } = await request<{ cart: SCart | null }>(CART_QUERY, { id: cartId });
  return cart && toCart(cart);
}

async function createCart(variantId: string, quantity: number, region: Region) {
  const d = await request<{ cartCreate: Payload }>(CART_CREATE, {
    input: { lines: [{ merchandiseId: variantId, quantity }], buyerIdentity: { countryCode: countryOf(region) } },
  });
  return unwrap(d.cartCreate);
}

export const shopifyCommerce: Commerce = {
  getProducts: fetchProducts,
  async getProduct(handle) {
    return (await fetchProducts()).find((p) => p.handle === handle) ?? null;
  },
  getCart,
  async addLine(cartId, variantId, quantity, region) {
    const existing = cartId ? await getCart(cartId).catch(() => null) : null;
    if (!existing) return createCart(variantId, quantity, region);
    const d = await request<{ cartLinesAdd: Payload }>(LINES_ADD, {
      cartId: existing.id, lines: [{ merchandiseId: variantId, quantity }],
    });
    const cart = unwrap(d.cartLinesAdd);
    return cart.currency === currencyOf(region) ? cart : this.setRegion(cart.id, region);
  },
  async updateLine(cartId, lineId, quantity) {
    const d = await request<{ cartLinesUpdate: Payload }>(LINES_UPDATE, { cartId, lines: [{ id: lineId, quantity }] });
    return unwrap(d.cartLinesUpdate);
  },
  async setRegion(cartId, region) {
    const d = await request<{ cartBuyerIdentityUpdate: Payload }>(BUYER_UPDATE, {
      cartId, buyerIdentity: { countryCode: countryOf(region) },
    });
    return unwrap(d.cartBuyerIdentityUpdate);
  },
};
