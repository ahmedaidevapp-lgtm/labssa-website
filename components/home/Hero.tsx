"use client";
import { useMotionValueEvent, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useHeroProgress } from "@/components/providers/hero-progress";
import { useStore } from "@/components/providers/store";
import { MenuIcon } from "@/components/ui/icons";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import poster from "@/public/video/hero-poster.jpg";
import { TRAVEL_START, span } from "./timeline";

/**
 * Full-screen video the visitor scrolls THROUGH. The section is 80svh taller than its sticky stage,
 * and that fixed distance drives everything. (It is measured from layout rather than innerHeight, so
 * collapsing mobile toolbars can't make progress jump.)
 * The stage is 100lvh so no gap shows under it once the toolbars are gone.
 * `children` is the first content block; it overlaps the dissolved end of the hero.
 */
export function Hero({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const wantsPlay = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const { openPanel } = useStore();
  const reduced = useReducedMotion();
  const p = useHeroProgress();
  const { scrollY } = useScroll();
  const distance = useRef(0);

  useEffect(() => {
    const update = () => {
      const s = section.current, g = stage.current;
      if (!s || !g) return;
      const travel = s.offsetHeight - g.offsetHeight;
      // With reduced motion the section is one screen tall, so track that screen scrolling away.
      distance.current = travel > 8 ? travel : g.offsetHeight * 0.9;
      p.set(span(window.scrollY, 0, distance.current));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(section.current!);
    ro.observe(stage.current!);
    return () => ro.disconnect();
  }, [p]);

  useMotionValueEvent(scrollY, "change", (y) => {
    if (distance.current) p.set(span(y, 0, distance.current));
  });

  // Don't decode video nobody can see; resume when scrolled back (unless the visitor paused it).
  useMotionValueEvent(p, "change", (v) => {
    const el = video.current;
    if (!el) return;
    if (v >= 1 && !el.paused) el.pause();
    else if (v < 1 && el.paused && wantsPlay.current) el.play().catch(() => {});
  });

  useEffect(() => {
    const el = video.current!;
    el.muted = true; // React does not render the muted attribute reliably; iOS needs it to autoplay.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wantsPlay.current = false;
      el.pause();
    } else if (el.paused) el.play().catch(() => {});
    if (!el.paused) { setPlaying(true); setStarted(true); }
  }, []);

  const toggle = () => {
    const el = video.current!;
    wantsPlay.current = el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  const dissolve = useTransform(p, (v) => (reduced ? 0 : span(v, TRAVEL_START, 0.97)));
  const controls = useTransform(p, (v) => 1 - span(v, TRAVEL_START, 0.74));
  const controlsVisibility = useTransform(controls, (v) => (v < 0.02 ? "hidden" : "visible"));
  const next = useTransform(p, (v) => (reduced ? 1 : span(v, 0.8, 1)));

  return (
    <>
      <section ref={section} aria-label="Brand film" className="relative h-[calc(80svh+100lvh)] motion-reduce:h-lvh">
        <h1 className="sr-only">LABSSA</h1>
        <div ref={stage} className="sticky top-0 h-lvh overflow-hidden bg-ink">
          <div className="absolute inset-0">
            <Image src={poster} alt="" fill preload fetchPriority="high" sizes="100vw" className="object-cover" />
          </div>
          <video
            ref={video}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${started ? "opacity-100" : "opacity-0"}`}
            poster={poster.src} autoPlay muted loop playsInline preload="metadata"
            aria-hidden="true" tabIndex={-1}
            onPlaying={() => { setPlaying(true); setStarted(true); }}
            onPause={() => setPlaying(false)}
          >
            <source src="/video/hero.webm" type="video/webm" />
            <source src="/video/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-video-shade to-transparent" />
          <m.div className="absolute inset-0 bg-bg" style={{ opacity: dissolve }} initial={false} />

          <m.div className="absolute inset-x-0 top-0 h-svh text-on-video" style={{ opacity: controls, visibility: controlsVisibility }} initial={false}>
            <button
              type="button" onClick={() => openPanel("menu")} aria-label="Open menu" aria-haspopup="dialog"
              className="absolute left-(--gutter) top-0 -ml-3 flex h-(--header-h) items-center p-3"
            >
              <MenuIcon className="w-7" />
            </button>
            <div
              className="absolute inset-x-(--gutter) flex items-end justify-between md:block"
              style={{ bottom: "calc(var(--gutter) + var(--banner-h))" }}
            >
              <button
                type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}
                className="label draw py-3 md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 md:py-1"
              >
                {playing ? "Pause" : "Play"}
              </button>
              <Link href="/shop" className="label draw py-3 md:absolute md:bottom-0 md:right-0 md:py-1">
                Shop the collection <span aria-hidden="true">→</span>
              </Link>
            </div>
          </m.div>
        </div>
      </section>
      <m.div className="relative motion-safe:-mt-[74svh]" style={{ opacity: next }} initial={false}>{children}</m.div>
    </>
  );
}
