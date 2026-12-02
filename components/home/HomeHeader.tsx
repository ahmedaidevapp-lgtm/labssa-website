"use client";
import { useMotionValue, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useLayoutEffect, useRef } from "react";
import { HeaderRow } from "@/components/layout/Header";
import { Logo } from "@/components/Logo";
import { useHeroProgress } from "@/components/providers/hero-progress";
import { site } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { TRAVEL_START, easeInOut, span } from "./timeline";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The signature: ONE logo that rests large and red at the bottom-left of the hero, then travels into
 * the header's top-left slot and turns ink as the hero is scrolled through.
 *
 * It is laid out by CSS at its START position and full size (so the first paint is right without JS,
 * and it scales down rather than up, which keeps it sharp). Only transform and color are animated.
 * The END position is measured from the real header slot and re-measured on every resize.
 */
export function HomeHeader() {
  const p = useHeroProgress();
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const logo = useRef<HTMLAnchorElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const ds = useMotionValue(1);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const a = logo.current, b = slot.current;
      if (!a || !b) return;
      // Resolved left/top/width ignore transforms, so this is the resting position at any scroll
      // progress. (offsetLeft/Width would too, but they round to whole pixels.)
      const from = getComputedStyle(a);
      const to = b.getBoundingClientRect();
      dx.set(to.left - parseFloat(from.left));
      dy.set(to.top - parseFloat(from.top));
      ds.set(to.width / parseFloat(from.width));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(logo.current!);
    ro.observe(slot.current!);
    // Consent banner opening/closing moves the resting position without resizing anything.
    const mo = new MutationObserver(measure);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-consent"] });
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); mo.disconnect(); window.removeEventListener("resize", measure); };
  }, [dx, dy, ds]);

  const t = useTransform(p, (v) => easeInOut(span(v, TRAVEL_START, 1)));
  // Reduced motion: no travel. The logo scrolls away with the hero, then fades in at its header slot.
  const landed = useTransform(p, (v) => v > 0.6);
  const x = useTransform(() => (reduced ? (landed.get() ? dx.get() : 0) : dx.get() * t.get()));
  const y = useTransform(() => (reduced ? (landed.get() ? dy.get() : -Math.max(0, scrollY.get())) : dy.get() * t.get()));
  const scale = useTransform(() => (reduced ? (landed.get() ? ds.get() : 1) : 1 + (ds.get() - 1) * t.get()));
  const color = useTransform(() => {
    const k = reduced ? (landed.get() ? 1 : 0) : t.get();
    return `color-mix(in srgb, var(--color-ink) ${k * 100}%, var(--color-brand-red))`;
  });
  const logoOpacity = useTransform(() => (reduced ? Math.max(1 - span(p.get(), 0.3, 0.6), span(p.get(), 0.65, 1)) : 1));

  const bar = useTransform(p, (v) => span(v, 0.78, 1));
  // The bar's background comes last, once the video has dissolved, so it never shows as a strip.
  const barBg = useTransform(p, (v) => span(v, 0.96, 1));
  const visibility = useTransform(bar, (v) => (v < 0.02 ? "hidden" : "visible"));

  return (
    <header>
      <m.div
        className="fixed inset-x-0 top-0 z-40 border-b border-transparent"
        style={{ opacity: bar, visibility }}
        initial={false}
      >
        <m.div className="absolute inset-x-0 -bottom-px top-0 -z-10 border-b border-line bg-bg" style={{ opacity: barBg }} initial={false} />
        <HeaderRow slotRef={slot} />
      </m.div>
      <m.a
        ref={logo}
        href="/"
        aria-label={`${site.name}, home`}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        }}
        className="fixed z-50 block w-(--hero-logo-w)"
        style={{
          left: "var(--gutter)",
          // svh keeps the resting spot still while mobile browser toolbars collapse.
          top: "calc(100svh - var(--gutter) - var(--banner-h) - var(--hero-row) - var(--hero-logo-w) * var(--logo-ratio))",
          transformOrigin: "0 0", x, y, scale, color, opacity: logoOpacity,
        }}
      >
        <Logo className="block w-full" />
      </m.a>
    </header>
  );
}
