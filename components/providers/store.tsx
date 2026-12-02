"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { addToCart, setCartRegion, setLineQuantity, type CartResult } from "@/app/actions";
import { COOKIES } from "@/lib/site";
import type { Cart, Region } from "@/lib/types";

type Panel = "cart" | "menu" | null;

type Store = {
  cart: Cart | null;
  pending: boolean;
  error: string | null;
  add: (variantId: string) => Promise<boolean>;
  setQuantity: (lineId: string, quantity: number) => Promise<boolean>;
  region: Region;
  changeRegion: (r: Region) => void;
  panel: Panel;
  openPanel: (p: Exclude<Panel, null>) => void;
  closePanel: () => void;
};

const Ctx = createContext<Store | null>(null);

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider missing");
  return s;
}

const YEAR = 60 * 60 * 24 * 365;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [inFlight, setInFlight] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [region, setRegion] = useState<Region>("US");
  const [panel, setPanel] = useState<Panel>(null);
  const touched = useRef(false); // a mutation beat the initial load

  useEffect(() => {
    // The inline script in the layout has already applied the saved currency to <html>.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (document.documentElement.dataset.currency === "EUR") setRegion("EU");
    fetch("/api/cart")
      .then((r) => r.json())
      .then((d: { cart: Cart | null }) => { if (!touched.current) setCart(d.cart); })
      .catch(() => {});
  }, []);

  const run = useCallback(async (work: () => Promise<CartResult | null>) => {
    touched.current = true;
    setError(null);
    setInFlight((n) => n + 1);
    try {
      const result = await work();
      if (result?.error) { setError(result.error); return false; }
      if (result?.cart) setCart(result.cart);
      return true;
    } catch {
      setError("We couldn’t update your bag. Please try again.");
      return false;
    } finally {
      setInFlight((n) => n - 1);
    }
  }, []);

  const openPanel = useCallback((p: Exclude<Panel, null>) => setPanel(p), []);
  const closePanel = useCallback(() => setPanel(null), []);

  const add = useCallback(async (variantId: string) => {
    const ok = await run(() => addToCart(variantId));
    if (ok) setPanel("cart");
    return ok;
  }, [run]);

  const setQuantity = useCallback(
    (lineId: string, quantity: number) => run(() => setLineQuantity(lineId, quantity)), [run]);

  const changeRegion = useCallback((next: Region) => {
    setRegion(next);
    document.cookie = `${COOKIES.region}=${next};path=/;max-age=${YEAR};samesite=lax`;
    document.documentElement.dataset.currency = next === "EU" ? "EUR" : "USD";
    void run(() => setCartRegion(next));
  }, [run]);

  const value = useMemo<Store>(
    () => ({ cart, pending: inFlight > 0, error, add, setQuantity, region, changeRegion, panel, openPanel, closePanel }),
    [cart, inFlight, error, add, setQuantity, region, changeRegion, panel, openPanel, closePanel]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
