"use client";
import { useState } from "react";

/** TEMPORARY, development only: compare cream and white. Remove with the html[data-bg] rule once decided. */
export function BgToggle() {
  const [alt, setAlt] = useState(false);
  return (
    <button
      type="button"
      className="label fixed right-3 z-[90] border border-ink bg-bg px-3 py-2"
      style={{ bottom: "calc(var(--banner-h) + 176px)" }}
      onClick={() => { document.documentElement.dataset.bg = alt ? "" : "alt"; setAlt(!alt); }}
    >
      Dev: {alt ? "White" : "Cream"}
    </button>
  );
}
