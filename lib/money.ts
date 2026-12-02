import type { Currency } from "./types";

export function formatMoney(amount: number, currency: Currency) {
  return new Intl.NumberFormat("en-US", {
    style: "currency", currency, minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}
