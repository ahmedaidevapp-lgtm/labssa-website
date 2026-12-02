import { useSyncExternalStore } from "react";
import { COOKIES } from "@/lib/site";

export type Consent = "accepted" | "declined" | null;
const EVENT = "labssa:consent";
const HALF_YEAR = 60 * 60 * 24 * 180;

const read = (): Consent => {
  const v = document.cookie.match(new RegExp(`(?:^|; )${COOKIES.consent}=(accepted|declined)`))?.[1];
  return (v as Consent | undefined) ?? null;
};
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};

export const useConsent = () => useSyncExternalStore(subscribe, read, () => null);

export function setConsent(v: Exclude<Consent, null>) {
  const withdrawn = read() === "accepted" && v === "declined";
  document.cookie = `${COOKIES.consent}=${v};path=/;max-age=${HALF_YEAR};samesite=lax`;
  delete document.documentElement.dataset.consent;
  window.dispatchEvent(new Event(EVENT));
  // Scripts that already loaded can't be unloaded, so withdrawing consent starts a clean page.
  if (withdrawn) window.location.reload();
}

export function reopenConsent() {
  document.documentElement.dataset.consent = "pending";
  document.querySelector<HTMLElement>(".consent button")?.focus();
}
