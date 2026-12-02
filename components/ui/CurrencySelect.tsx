"use client";
import { useStore } from "@/components/providers/store";

export function CurrencySelect({ id }: { id: string }) {
  const { region, changeRegion } = useStore();
  return (
    <div className="relative inline-flex items-center">
      <label htmlFor={id} className="sr-only">Country and currency</label>
      <select
        id={id} value={region} onChange={(e) => changeRegion(e.target.value === "EU" ? "EU" : "US")}
        className="cursor-pointer appearance-none bg-transparent py-2 pr-5 text-small text-ink"
      >
        <option value="US">USD (United States)</option>
        <option value="EU">EUR (Europe)</option>
      </select>
      <svg viewBox="0 0 10 6" className="pointer-events-none absolute right-0 w-2.5" fill="none" stroke="currentColor" aria-hidden="true"><path d="m1 1 4 4 4-4" /></svg>
    </div>
  );
}
