import type { ReactNode } from "react";

export const PLACEHOLDER = "[PLACEHOLDER — replace before launch]";

export function Prose({ title, sections }: { title: string; sections: { heading: string; body: ReactNode }[] }) {
  return (
    <div className="pt-header px-gutter pb-32">
      <h1 className="py-14 text-hero md:py-24">{title}</h1>
      <p className="label mb-10 md:ml-[33.333%]">{PLACEHOLDER}</p>
      <div className="border-t border-line">
        {sections.map((s) => (
          <section key={s.heading} className="grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-3 md:py-10">
            <h2 className="label font-sans">{s.heading}</h2>
            <div className="max-w-(--measure) md:col-span-2">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
