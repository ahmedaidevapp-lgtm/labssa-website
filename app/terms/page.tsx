import { Prose, PLACEHOLDER } from "@/components/Prose";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Terms & Conditions", "The terms that apply to orders.", "/terms");

export default function TermsPage() {
  return <Prose title="Terms & Conditions" sections={[
    { heading: "Seller", body: `${PLACEHOLDER} Legal entity, registration and VAT details.` },
    { heading: "Orders and prices", body: `${PLACEHOLDER} When a contract is formed, currencies, and taxes.` },
    { heading: "Payment", body: `${PLACEHOLDER} Payment is handled by Shopify’s checkout.` },
    { heading: "Liability", body: `${PLACEHOLDER} Warranties and limits of liability.` },
    { heading: "Governing law", body: `${PLACEHOLDER} Jurisdiction and dispute resolution.` },
  ]} />;
}
