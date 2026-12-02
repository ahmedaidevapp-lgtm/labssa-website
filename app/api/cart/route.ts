import { cookies } from "next/headers";
import { commerce } from "@/lib/commerce";
import { COOKIES } from "@/lib/site";

/** Initial cart load, so pages themselves stay static. */
export async function GET() {
  const id = (await cookies()).get(COOKIES.cart)?.value;
  let cart = null;
  try {
    cart = id ? await commerce.getCart(id) : null;
  } catch (e) {
    console.error("[cart]", e);
  }
  return Response.json({ cart }, { headers: { "Cache-Control": "no-store" } });
}
