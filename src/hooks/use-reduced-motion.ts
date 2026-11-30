"use client";

import { useEffect, useState } from "react";

/**
 * `prefers-reduced-motion`, read only after mount.
 *
 * Framer's own `useReducedMotion()` reads `matchMedia` during render, so a
 * visitor whose OS asks for reduced motion gets `true` on the client and
 * `false` on the server. Any `initial={reduce ? false : {...}}` built on that
 * value then renders two different trees, and React cannot patch it. This
 * hook starts at `false` (the prerendered value), flips once after mount, and
 * keeps listening, so server output and the first client render always agree.
 */
export function useReducedMotionSafe() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mql.matches);

    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return reduced;
}
