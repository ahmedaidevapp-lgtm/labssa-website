import { formatMoney } from "@/lib/money";

/** Renders both currencies; CSS shows the one chosen (see .cur-* in globals.css). */
export function Price({ usd, eur }: { usd: number; eur: number }) {
  return (
    <>
      <span className="cur-USD">{formatMoney(usd, "USD")}</span>
      <span className="cur-EUR">{formatMoney(eur, "EUR")}</span>
    </>
  );
}
