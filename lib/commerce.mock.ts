import "server-only";
import { products } from "./products.mock";
import { currencyOf, MAX_QUANTITY, type Cart, type Commerce, type Region } from "./types";

/**
 * Stateless mock cart: the cart ID itself encodes the lines. It survives reloads and works on
 * serverless hosts with no database. The ID changes on every edit, so callers always store `cart.id`.
 */
type State = { r: Region; l: [variantId: string, quantity: number][] };

const findVariant = (variantId: string) => {
  for (const product of products) {
    const size = product.sizes.find((s) => s.variantId === variantId);
    if (size) return { product, size };
  }
  return null;
};

const encode = (s: State) => `mock:${Buffer.from(JSON.stringify(s)).toString("base64url")}`;

function decode(id: string): State | null {
  if (!id.startsWith("mock:")) return null;
  try {
    const raw = JSON.parse(Buffer.from(id.slice(5), "base64url").toString());
    if (!Array.isArray(raw?.l)) return null;
    const l: State["l"] = [];
    for (const entry of raw.l) {
      const [v, q] = Array.isArray(entry) ? entry : [];
      if (typeof v === "string" && findVariant(v) && Number.isInteger(q) && q > 0)
        l.push([v, Math.min(q, MAX_QUANTITY)]);
    }
    return { r: raw.r === "EU" ? "EU" : "US", l };
  } catch {
    return null;
  }
}

function toCart(state: State): Cart {
  const currency = currencyOf(state.r);
  const lines = state.l.map(([variantId, quantity]) => {
    const { product, size } = findVariant(variantId)!;
    return {
      id: variantId, variantId, quantity,
      handle: product.handle, title: product.title, color: product.color, size: size.label,
      unitPrice: currency === "EUR" ? product.priceEUR : product.priceUSD,
      image: product.images[0],
    };
  });
  return {
    id: encode(state), currency, lines,
    quantity: lines.reduce((n, l) => n + l.quantity, 0),
    subtotal: lines.reduce((n, l) => n + l.quantity * l.unitPrice, 0),
    checkoutUrl: "/checkout/mock",
  };
}

export const mockCommerce: Commerce = {
  async getProducts() {
    return products;
  },
  async getProduct(handle) {
    return products.find((p) => p.handle === handle) ?? null;
  },
  async getCart(cartId) {
    const state = decode(cartId);
    return state && toCart(state);
  },
  async addLine(cartId, variantId, quantity, region) {
    const state = (cartId && decode(cartId)) || { r: region, l: [] };
    const found = findVariant(variantId);
    if (!found || !found.size.available) throw new Error("This size is not available.");
    const line = state.l.find(([v]) => v === variantId);
    if (line) line[1] = Math.min(line[1] + quantity, MAX_QUANTITY);
    else state.l.push([variantId, Math.min(quantity, MAX_QUANTITY)]);
    return toCart({ ...state, r: region });
  },
  async updateLine(cartId, lineId, quantity) {
    const state = decode(cartId) ?? { r: "US" as const, l: [] };
    state.l = state.l
      .map(([v, q]): [string, number] => [v, v === lineId ? Math.min(quantity, MAX_QUANTITY) : q])
      .filter(([, q]) => q > 0);
    return toCart(state);
  },
  async setRegion(cartId, region) {
    return toCart({ ...(decode(cartId) ?? { l: [] }), r: region });
  },
};
