"use client";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";
import { HeroProgressProvider } from "./hero-progress";
import { StoreProvider } from "./store";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}>
        <HeroProgressProvider>
          <StoreProvider>{children}</StoreProvider>
        </HeroProgressProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
