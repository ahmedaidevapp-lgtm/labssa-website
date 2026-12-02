"use client";
import { useActionState } from "react";
import type { FormState } from "@/app/actions";
import { ArrowIcon } from "@/components/ui/icons";

type Props = {
  id: string;
  action: (s: FormState, d: FormData) => Promise<FormState>;
  label: string;
  submitLabel: string;
  hidden?: Record<string, string>;
};

/** One-line email capture with an underline input (newsletter, notify me). */
export function EmailForm({ id, action, label, submitLabel, hidden }: Props) {
  const [state, submit, pending] = useActionState(action, { status: "idle" });
  if (state.status === "ok") return <p role="status" className="py-3 text-small">{state.message}</p>;
  return (
    <form action={submit} noValidate>
      {hidden && Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <div className="flex items-center border-b border-line-strong transition-colors duration-200 ease-quiet focus-within:border-ink">
        <label htmlFor={id} className="sr-only">{label}</label>
        <input
          id={id} name="email" type="email" autoComplete="email" placeholder={label} required
          aria-invalid={state.status === "error"} aria-describedby={`${id}-msg`}
          className="min-w-0 flex-1 bg-transparent py-3 text-base placeholder:text-muted focus-visible:outline-none md:text-small"
        />
        <button type="submit" disabled={pending} aria-label={submitLabel} className="p-3 pr-0 transition-opacity duration-200 ease-quiet hover:opacity-60 disabled:opacity-40">
          <ArrowIcon />
        </button>
      </div>
      <p id={`${id}-msg`} role="status" className="min-h-6 pt-2 text-small">{state.status === "error" ? state.message : ""}</p>
    </form>
  );
}
