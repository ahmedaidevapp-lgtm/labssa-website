"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { ProductImage } from "@/lib/types";
import { Zoom } from "./Zoom";

/** Desktop: photos stacked at full column width. Mobile: the same markup as a swipe carousel. */
export function Gallery({ images, title }: { images: ProductImage[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const track = useRef<HTMLUListElement>(null);

  return (
    <div className="relative">
      <ul
        ref={track}
        aria-label={`${title}, photos`}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto md:block md:overflow-visible"
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {images.map((img, i) => (
          <li key={img.src} className="w-full shrink-0 snap-center">
            <button
              type="button" onClick={() => setZoom(i)} aria-label={`Enlarge photo ${i + 1} of ${images.length}: ${img.alt}`}
              className="relative block aspect-4/5 max-h-(--gallery-max-h) w-full -outline-offset-4 md:cursor-zoom-in"
            >
              <Image
                src={img.src} alt={img.alt} fill quality={85} sizes="(min-width: 48rem) 60vw, 100vw"
                {...(i === 0 ? { preload: true, fetchPriority: "high" as const } : {})}
                className="frame-img"
              />
            </button>
          </li>
        ))}
      </ul>
      {images.length > 1 && (
        <p className="label absolute bottom-3 right-(--gutter) tabular-nums md:hidden" aria-hidden="true">{index + 1} / {images.length}</p>
      )}
      <Zoom images={images} index={zoom} onChange={setZoom} />
    </div>
  );
}
