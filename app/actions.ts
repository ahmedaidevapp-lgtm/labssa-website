"use server";

import { cookies, headers } from "next/headers";
import { commerce, commerceMode } from "@/lib/commerce";
import { COOKIES, site } from "@/lib/site";
import { MAX_QUANTITY, type Cart, type Region } from "@/lib/types";

export type CartResult = { cart: Cart; error?: never } | { error: string; cart?: never };
export type FormState = { status: "idle" | "ok" | "error"; message?: string };

const CART_DAYS = 14;

async function region(): Promise<Region> {
  return (await cookies()).get(COOKIES.region)?.value === "EU" ? "EU" : "US";
}

async function saved(work: (cartId: string | null) => Promise<Cart>): Promise<CartResult> {
  const jar = await cookies();
  try {
    const cart = await work(jar.get(COOKIES.cart)?.value ?? null);
    jar.set(COOKIES.cart, cart.id, {
      httpOnly: true, sameSite: "lax", // Safari drops Secure cookies on http://localhost, so follow the real protocol.
      secure: (await headers()).get("x-forwarded-proto") === "https",
      path: "/", maxAge: 60 * 60 * 24 * CART_DAYS,
    });
    return { cart };
  } catch (e) {
    console.error("[cart]", e);
    return { error: "We couldn’t update your bag. Please try again." };
  }
}

export async function addToCart(variantId: string): Promise<CartResult> {
  if (typeof variantId !== "string" || variantId.length > 200) return { error: "Unknown item." };
  const r = await region();
  return saved((id) => commerce.addLine(id, variantId, 1, r));
}

export async function setLineQuantity(lineId: string, quantity: number): Promise<CartResult> {
  if (typeof lineId !== "string" || !Number.isInteger(quantity) || quantity < 0 || quantity > MAX_QUANTITY)
    return { error: "That quantity isn’t available." };
  return saved((id) => {
    if (!id) throw new Error("No cart");
    return commerce.updateLine(id, lineId, quantity);
  });
}

/** Called after the currency selector changes, so the open cart reprices. */
export async function setCartRegion(next: Region): Promise<CartResult | null> {
  if (!(await cookies()).get(COOKIES.cart)) return null;
  const r: Region = next === "EU" ? "EU" : "US";
  return saved((id) => commerce.setRegion(id!, r));
}

const isEmail = (v: unknown): v is string =>
  typeof v === "string" && v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** Without a connected service a form must not pretend it worked, so outside mock mode it says so. */
const notConnected: FormState = { status: "error", message: `This form isn’t available yet. Please write to ${site.email}.` };

// TODO: connect to Shopify customer marketing consent.
export async function subscribe(_: FormState, data: FormData): Promise<FormState> {
  const email = data.get("email");
  if (!isEmail(email)) return { status: "error", message: "Please enter a valid email address." };
  if (commerceMode !== "mock") return notConnected;
  console.log("[mock] newsletter signup:", email);
  return { status: "ok", message: "Thank you. You’re on the list." };
}

// TODO: connect to a back-in-stock service.
export async function notifyMe(_: FormState, data: FormData): Promise<FormState> {
  const email = data.get("email");
  if (!isEmail(email)) return { status: "error", message: "Please enter a valid email address." };
  if (commerceMode !== "mock") return notConnected;
  console.log("[mock] notify when back:", String(data.get("handle")).slice(0, 80), email);
  return { status: "ok", message: "Thank you. We’ll write when it’s back." };
}

// TODO: send with an email service such as Resend.
export async function sendMessage(_: FormState, data: FormData): Promise<FormState> {
  const name = String(data.get("name") ?? "").trim();
  const email = data.get("email");
  const message = String(data.get("message") ?? "").trim();
  if (!name || name.length > 120) return { status: "error", message: "Please enter your name." };
  if (!isEmail(email)) return { status: "error", message: "Please enter a valid email address." };
  if (!message || message.length > 5000) return { status: "error", message: "Please write a message." };
  if (commerceMode !== "mock") return notConnected;
  console.log("[mock] contact message:", { name, email, message });
  return { status: "ok" };
}
