"use client";
import { useEffect, useState } from "react";

/**
 * TEMPORARY, development only: the 12-column grid the layout is aligned to (same gutter and gap
 * tokens as the pages). Toggle with the button or the G key. Remove with BgToggle before launch.
 */
export function GridOverlay() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key.toLowerCase() !== "g" || e.metaKey || e.ctrlKey || e.altKey || t.closest("input, textarea, select")) return;
      setOn((v) => !v);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <button
        type="button" onClick={() => setOn(!on)} aria-pressed={on}
        className="label fixed right-3 z-[90] border border-ink bg-bg px-3 py-2"
        style={{ bottom: "calc(var(--banner-h) + 224px)" }}
      >
        Dev: Grid {on ? "on" : "off"}
      </button>
      {on && (
        <div aria-hidden="true" className="px-gutter pointer-events-none fixed inset-0 z-[95] grid grid-cols-12 gap-x-(--grid-gap)">
          {Array.from({ length: 12 }, (_, i) => <div key={i} className="bg-brand-red/10" />)}
        </div>
      )}
    </>
  );
}
