import { Prose, PLACEHOLDER } from "@/components/Prose";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Shipping & Returns", "Shipping times, costs and returns.", "/shipping-returns");

export default function ShippingReturnsPage() {
  return <Prose title="Shipping & Returns" sections={[
    { heading: "Where we ship", body: `${PLACEHOLDER} We ship to the United States and Europe.` },
    { heading: "Delivery times and cost", body: `${PLACEHOLDER} State delivery times, carriers and costs for each region.` },
    { heading: "Duties and taxes", body: `${PLACEHOLDER} State who pays import duties and VAT, by region.` },
    { heading: "Returns", body: `${PLACEHOLDER} State the return window, condition of items, and who pays return shipping. EU customers have a statutory 14-day right of withdrawal: have this section reviewed.` },
    { heading: "Refunds", body: `${PLACEHOLDER} State how and when refunds are made.` },
  ]} />;
}
