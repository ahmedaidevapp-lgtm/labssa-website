"use client";
import { useConsent } from "./consent";

/** The only place analytics may be added. Nothing renders, and nothing loads, before consent. */
export function Analytics() {
  const consent = useConsent();
  if (consent !== "accepted") return null;
  // TODO: return the analytics <Script> here.
  return null;
}
