import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import poster from "@/public/video/hero-poster.jpg";
import stitch from "@/public/about/stitch.jpg";
import cloth from "@/public/about/cloth.jpg";

export const metadata = pageMetadata("About", "The story, the craft and the people behind LABSSA.", "/about");

// PLACEHOLDER COPY AND IMAGES: replace before launch.
const BLOCKS = [
  { title: "The story", image: poster, alt: "A train passing through a station, in black and white",
    text: "LABSSA begins with two pieces. Not a season, not a range: two things we wanted to own and could not find. Everything we make next will start the same way." },
  { title: "The craft and materials", image: stitch, alt: "Close view of a zip edged in blanket stitch, in black and white",
    text: "We start with the cloth: how it falls, how it warms, how it wears. The details stay few so that each can be done well. A line of blanket stitch. A lining only the wearer sees." },
  { title: "The people", image: cloth, alt: "Close view of a brushed collar and two buttons, in black and white",
    text: "[PLACEHOLDER] A few lines introducing the people who design and make each piece." },
];

export default function AboutPage() {
  return (
    <div className="pt-header pb-(--section)">
      <div className="px-gutter py-(--section)"><h1 className="max-w-[18ch] text-display">Few things, made with great care.</h1></div>
      <div className="space-y-(--section)">
        {BLOCKS.map((b, i) => (
          <section key={b.title} className="px-gutter grid items-center gap-x-(--grid-gap) gap-y-8 md:grid-cols-12">
            <div className={`relative aspect-4/5 overflow-hidden md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
              <Image src={b.image} alt={b.alt} fill sizes="(min-width: 48rem) 48vw, 92vw" className="object-cover"
                {...(i === 0 ? { loading: "eager" as const } : {})} />
            </div>
            <div className={`md:col-span-5 ${i % 2 ? "md:col-start-1" : "md:col-start-8"}`}>
              <h2 className="label font-sans">{b.title}</h2>
              <p className="mt-6 font-display text-h2">{b.text}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
