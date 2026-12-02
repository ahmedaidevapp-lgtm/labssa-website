import "server-only";
import { mockCommerce } from "./commerce.mock";
import { shopifyCommerce } from "./commerce.shopify";
import type { Commerce } from "./types";

/**
 * The single switch between mock data and Shopify.
 *   COMMERCE_MODE=mock | shopify
 * Unset: shopify if credentials are present, otherwise mock.
 */
export const commerceMode: "mock" | "shopify" =
  process.env.COMMERCE_MODE === "mock" ? "mock"
  : process.env.COMMERCE_MODE === "shopify" ? "shopify"
  : process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ? "shopify" : "mock";

export const commerce: Commerce = commerceMode === "shopify" ? shopifyCommerce : mockCommerce;
