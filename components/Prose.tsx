import type { ReactNode } from "react";

export const PLACEHOLDER = "[PLACEHOLDER — replace before launch]";

export function Prose({ title, sections }: { title: string; sections: { heading: string; body: ReactNode }[] }) {
  return (
    <div className="pt-header px-gutter pb-(--section)">
      <h1 className="py-16 text-h1 md:py-24">{title}</h1>
      <div className="mb-8 grid gap-x-(--grid-gap) md:grid-cols-3"><p className="label md:col-start-2">{PLACEHOLDER}</p></div>
      <div className="border-t border-line">
        {sections.map((s) => (
          <section key={s.heading} className="grid gap-x-(--grid-gap) gap-y-3 border-b border-line py-8 md:grid-cols-3 md:py-12">
            <h2 className="label font-sans">{s.heading}</h2>
            <div className="max-w-(--measure) md:col-span-2">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
