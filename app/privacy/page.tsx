import { Prose, PLACEHOLDER } from "@/components/Prose";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Privacy Policy", "How LABSSA handles personal data.", "/privacy");

export default function PrivacyPage() {
  return <Prose title="Privacy Policy" sections={[
    { heading: "Who we are", body: `${PLACEHOLDER} Legal entity, address and contact for data requests.` },
    { heading: "What we collect", body: `${PLACEHOLDER} Orders, newsletter, contact messages.` },
    { heading: "Cookies", body: `${PLACEHOLDER} Essential: labssa_cart (your bag), labssa_region (currency), labssa_consent (your cookie choice). Analytics: none until you accept.` },
    { heading: "Who processes it", body: `${PLACEHOLDER} Shopify (orders and payment), Vercel (hosting), and any email provider.` },
    { heading: "Your rights", body: `${PLACEHOLDER} Access, correction, deletion, portability and complaint under GDPR and applicable US state law.` },
  ]} />;
}
