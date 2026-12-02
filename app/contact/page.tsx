import { ContactForm } from "@/components/forms/ContactForm";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
export const metadata = pageMetadata("Contact", "Write to LABSSA.", "/contact");

export default function ContactPage() {
  return (
    <div className="pt-header px-gutter grid gap-x-(--grid-gap) gap-y-12 pb-(--section) md:grid-cols-2">
      <div>
        <h1 className="pt-16 text-h1 md:pt-24">Contact</h1>
        <p className="mt-8 max-w-sm">Questions about a piece, a size or an order. We read everything.</p>
        <p className="mt-8"><a href={`mailto:${site.email}`} className="drawn">{site.email}</a></p>
        <p className="mt-3"><a href={site.instagram} target="_blank" rel="noreferrer" className="drawn">Instagram</a></p>
      </div>
      <div className="max-w-xl md:pt-24"><ContactForm /></div>
    </div>
  );
}
