"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

/**
 * Smooth scroll, matched to the reference site (antislop.ai.id):
 * 0.9s eased wheel scroll, slight wheel damping, and a 1.0s tween for
 * same-page anchors. Lenis owns the behaviour so `scroll-behavior: smooth`
 * must stay off in CSS or the two fight.
 */
const easeOutCubic = (progress: number) => 1 - Math.pow(1 - progress, 3);

const SCROLL_OPTIONS = {
  duration: 0.9,
  easing: easeOutCubic,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1,
  // Anchor clicks travel 1s and stop below the fixed header.
  anchors: { duration: 1, easing: easeOutCubic, offset: -88 },
};

/**
 * Visitors who ask for less motion get plain native scrolling: no Lenis, no
 * tweened anchors. The choice is read after mount and kept in sync, so the
 * server and the first client render agree and nothing hydrates differently.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mql.matches);

    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={SCROLL_OPTIONS}>
      {children}
    </ReactLenis>
  );
}
