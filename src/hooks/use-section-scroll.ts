"use client";

import { useLenis } from "lenis/react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion";

/**
 * In-page navigation that does not touch the URL.
 *
 * The page is one route, so an anchor like `#side-work` only changes the
 * address bar and lets the browser jump, which means the back button starts
 * recording hashes and a reload lands mid-page. Scrolling to the element
 * directly keeps the route at `/` and the history clean.
 *
 * Lenis is used when it is running (it owns the momentum scroll on this page);
 * without it, a plain `scrollIntoView`. Under reduced motion the browser's own
 * `smooth` is already disabled by the global media query, so the fallback is
 * instant there without a branch.
 *
 * Shared by `BottomNav` and the hero's action buttons, so the two cannot drift
 * apart in offset or duration.
 */
const SECTION_OFFSET = -32;
const SECTION_DURATION = 1;

export function useSectionScroll() {
  const lenis = useLenis();
  const reduce = useReducedMotionSafe();

  const goTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, {
        offset: SECTION_OFFSET,
        duration: SECTION_DURATION,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  /**
   * The hero has no id of its own (`SECTIONS` deliberately omits it), so home
   * is scroll position 0 rather than an element. That works from anywhere.
   */
  const goHome = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: SECTION_DURATION });
    } else {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }
  };

  return { goTo, goHome };
}
