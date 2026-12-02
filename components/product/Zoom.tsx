"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon, CloseIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import type { ProductImage } from "@/lib/types";

type Props = { images: ProductImage[]; index: number | null; onChange: (i: number | null) => void };

export function Zoom({ images, index, onChange }: Props) {
  // Keep the last photo on screen while the dialog fades out.
  const [last, setLast] = useState(0);
  if (index !== null && index !== last) setLast(index);
  return (
    <Modal open={index !== null} onClose={() => onChange(null)} label="Photo viewer" variant="full">
      <Viewer key={last} images={images} index={last} onChange={onChange} />
    </Modal>
  );
}

function Viewer({ images, index, onChange }: Props & { index: number }) {
  const [close, setClose] = useState(false);
  const pane = useRef<HTMLDivElement>(null);
  const focal = useRef({ x: 0.5, y: 0.5 });
  const img = images[index];
  const many = images.length > 1;

  useEffect(() => {
    const step = (d: number) => onChange((index + d + images.length) % images.length);
    const onKey = (e: KeyboardEvent) => {
      if (!many) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, images.length, many, onChange]);

  // Enlarge around the point that was clicked.
  useEffect(() => {
    const p = pane.current;
    if (!p || !close) return;
    p.scrollTo(p.scrollWidth * focal.current.x - p.clientWidth / 2, p.scrollHeight * focal.current.y - p.clientHeight / 2);
  }, [close]);

  return (
    <>
      <div ref={pane} className="absolute inset-0 overflow-auto overscroll-contain">
        <button
          type="button" aria-label={close ? "Zoom out" : "Zoom in"}
          className={`relative block -outline-offset-4 ${close ? "aspect-4/5 w-[220vw] cursor-zoom-out md:w-[150vw]" : "size-full cursor-zoom-in"}`}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            if (e.detail) focal.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
            setClose(!close);
          }}
        >
          <Image src={img.src} alt={img.alt} fill quality={85} sizes={close ? "(min-width: 48rem) 150vw, 220vw" : "100vw"} className="object-contain" />
        </button>
      </div>
      <button type="button" onClick={() => onChange(null)} aria-label="Close photo viewer"
        className="absolute right-(--gutter) top-0 -mr-3 flex h-(--header-h) items-center p-3"><CloseIcon /></button>
      {many && (
        <div className="absolute inset-x-(--gutter) bottom-3 flex items-center justify-between">
          <button type="button" aria-label="Previous photo" className="-ml-3 p-3" onClick={() => onChange((index - 1 + images.length) % images.length)}><ArrowIcon className="w-6 rotate-180" /></button>
          <span className="label tabular-nums" role="status">{index + 1} / {images.length}</span>
          <button type="button" aria-label="Next photo" className="-mr-3 p-3" onClick={() => onChange((index + 1) % images.length)}><ArrowIcon className="w-6" /></button>
        </div>
      )}
    </>
  );
}
