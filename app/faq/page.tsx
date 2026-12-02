import Link from "next/link";
import { Prose, PLACEHOLDER } from "@/components/Prose";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("FAQ", "Shipping times, returns, sizing and care.", "/faq");

export default function FaqPage() {
  return <Prose title="FAQ" sections={[
    { heading: "How long does shipping take?", body: <>{PLACEHOLDER} Delivery estimates for the United States and Europe. <Link href="/shipping-returns" className="drawn">Shipping & Returns</Link></> },
    { heading: "Can I return my order?", body: <>{PLACEHOLDER} Return window and conditions. <Link href="/shipping-returns" className="drawn">Shipping & Returns</Link></> },
    { heading: "How do I find my size?", body: `${PLACEHOLDER} Each product page has a size guide with garment measurements.` },
    { heading: "How should I care for my piece?", body: `${PLACEHOLDER} Care instructions are on each product page and on the sewn-in label.` },
    { heading: "Which currencies can I pay in?", body: `${PLACEHOLDER} US dollars and euros. Change the currency at the bottom of any page.` },
  ]} />;
}
