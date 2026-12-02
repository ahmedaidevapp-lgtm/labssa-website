export type Currency = "USD" | "EUR";
/** The two storefront regions. Shopify needs a real country, see SHOPIFY_EUR_COUNTRY. */
export type Region = "US" | "EU";

export type Size = { label: string; available: boolean; variantId: string };
export type ProductImage = { src: string; alt: string; width: number; height: number };
export type SizeGuide = {
  note?: string;
  columns: string[]; // first column is the size label
  rows: { size: string; cm: number[] }[];
};

export type Product = {
  handle: string;
  number: string; // "01"
  title: string;
  shortDescription: string;
  description: string;
  priceUSD: number;
  priceEUR: number;
  color: string;
  sizes: Size[];
  /** At least two: [0] is the lead photo, [1] is the hover photo. */
  images: ProductImage[];
  materials: { label: string; value: string }[];
  fit: string;
  care: string[];
  sizeGuide: SizeGuide;
};

export type CartLine = {
  id: string;
  variantId: string;
  handle: string;
  title: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
  image: ProductImage;
};

export type Cart = {
  id: string;
  currency: Currency;
  lines: CartLine[];
  quantity: number;
  subtotal: number;
  checkoutUrl: string;
};

/** Every page and action goes through this interface; see lib/commerce.ts. */
export interface Commerce {
  getProducts(): Promise<Product[]>;
  getProduct(handle: string): Promise<Product | null>;
  getCart(cartId: string): Promise<Cart | null>;
  /** Creates the cart when `cartId` is null or has expired. */
  addLine(cartId: string | null, variantId: string, quantity: number, region: Region): Promise<Cart>;
  /** Quantity 0 removes the line. */
  updateLine(cartId: string, lineId: string, quantity: number): Promise<Cart>;
  setRegion(cartId: string, region: Region): Promise<Cart>;
}

export const MAX_QUANTITY = 10;
export const currencyOf = (r: Region): Currency => (r === "EU" ? "EUR" : "USD");
