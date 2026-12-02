"use client";
import { startTransition, useActionState } from "react";
import { sendMessage } from "@/app/actions";

const field = "mt-1 w-full border-b border-ink bg-transparent py-3 text-base focus-visible:shadow-[0_1px_0_0_var(--color-ink)] focus-visible:outline-none md:text-small";

export function ContactForm() {
  const [state, submit, pending] = useActionState(sendMessage, { status: "idle" });
  if (state.status === "ok")
    return <p role="status" className="font-display text-h2">Thank you. We’ll write back soon.</p>;
  return (
    <form
      // onSubmit instead of action: React clears `action` forms after each submit, which would lose
      // what was typed when there is an error to fix.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => submit(data));
      }}
      className="space-y-8"
    >
      <div><label htmlFor="c-name" className="label">Name</label><input id="c-name" name="name" required maxLength={120} autoComplete="name" className={field} /></div>
      <div><label htmlFor="c-email" className="label">Email</label><input id="c-email" name="email" type="email" required autoComplete="email" className={field} /></div>
      <div><label htmlFor="c-message" className="label">Message</label><textarea id="c-message" name="message" required maxLength={5000} rows={5} className={`${field} resize-none`} /></div>
      <div>
        <button type="submit" disabled={pending} className="label btn border border-ink transition-opacity duration-500 hover:opacity-60 disabled:opacity-40">Send</button>
        <p role="alert" className="mt-4 min-h-6 text-small">{state.status === "error" ? state.message : ""}</p>
      </div>
    </form>
  );
}
