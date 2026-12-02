"use client";
import { useMotionValue, type MotionValue } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";

/** Scroll progress through the home hero (0–1). Written by <Hero>, read by <HomeHeader>. */
const Ctx = createContext<MotionValue<number> | null>(null);

export function HeroProgressProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useMotionValue(0)}>{children}</Ctx.Provider>;
}
export function useHeroProgress() {
  const v = useContext(Ctx);
  if (!v) throw new Error("HeroProgressProvider missing");
  return v;
}
