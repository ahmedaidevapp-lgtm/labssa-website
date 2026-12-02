"use client";
import { useState } from "react";
import { CloseIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import type { SizeGuide } from "@/lib/types";

const UNITS = ["cm", "in"] as const;

export function SizeGuidePanel({ guide, title, open, onClose }: { guide: SizeGuide; title: string; open: boolean; onClose: () => void }) {
  const [unit, setUnit] = useState<(typeof UNITS)[number]>("cm");
  const show = (cm: number) => (unit === "cm" ? String(cm) : (Math.round((cm / 2.54) * 2) / 2).toString());
  return (
    <Modal open={open} onClose={onClose} label="Size guide" variant="right" className="w-full overflow-y-auto md:w-[max(40vw,480px)]">
      <div className="px-gutter flex h-(--header-h) items-center justify-between border-b border-line">
        <h2 className="label font-sans">Size guide</h2>
        <button type="button" onClick={onClose} aria-label="Close size guide" className="-m-3 p-3"><CloseIcon /></button>
      </div>
      <div className="px-gutter py-10">
        <p className="font-display text-title">{title}</p>
        <div className="mt-8 flex items-baseline justify-between gap-4">
          <p className="text-muted">{guide.note}</p>
          <div className="flex gap-4" role="group" aria-label="Units">
            {UNITS.map((u) => (
              <button key={u} type="button" aria-pressed={unit === u} onClick={() => setUnit(u)}
                className="label draw p-1 aria-pressed:bg-size-[100%_1px]">{u}</button>
            ))}
          </div>
        </div>
        <table className="mt-4 w-full border-t border-line text-left tabular-nums">
          <caption className="sr-only">{title} measurements in {unit === "cm" ? "centimeters" : "inches"}</caption>
          <thead>
            <tr>{guide.columns.map((c) => <th key={c} scope="col" className="label border-b border-line py-4 pr-2 font-normal">{c}</th>)}</tr>
          </thead>
          <tbody>
            {guide.rows.map((r) => (
              <tr key={r.size}>
                <th scope="row" className="border-b border-line py-4 pr-2 font-normal">{r.size}</th>
                {r.cm.map((v, i) => <td key={guide.columns[i + 1] ?? i} className="border-b border-line py-4 pr-2">{show(v)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Modal>
  );
}
