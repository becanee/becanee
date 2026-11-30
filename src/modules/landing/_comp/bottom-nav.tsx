"use client";

import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { House } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion";
import { useSectionSpy } from "@/hooks/use-section-spy";
import { HOME_NAV, NAV_SECTIONS, SECTION_IDS } from "@/lib/sections";

/**
 * The bottom pill nav, cloned from the reference.
 *
 * It is fixed at the bottom centre, hidden while the cover is on screen, and
 * fades in with a 16px rise once the reader passes roughly one screen (the
 * reference reveals it between 560 and 900px of scroll). The active item gets a
 * filled pill, which is the reference's own mark.
 *
 * It is the page's only fixed navigation, so the close affordance on mobile
 * lives in it too: on a phone the four items scroll horizontally and the pill
 * stays reachable with a thumb.
 */
const REVEAL_AT = 640;

export function BottomNav() {
  const reduce = useReducedMotionSafe();
  const lenis = useLenis();
  const [shown, setShown] = useState(false);
  const activeId = useSectionSpy({ ids: SECTION_IDS, offset: 72 });
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > REVEAL_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -32, duration: 1 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  /**
   * Home always scrolls back to the top, which is where the hero sits. The hero
   * has no id of its own (`SECTIONS` deliberately omits it), so this goes to 0
   * rather than to an element, and it works from any scroll position.
   */
  const goHome = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1 });
    } else {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-4 left-1/2 z-50 max-w-[calc(100%-1.5rem)] -translate-x-1/2 lg:bottom-6"
      style={{ pointerEvents: shown ? "auto" : "none" }}
    >
      <motion.div
        initial={false}
        animate={
          shown
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 16 }
        }
        transition={{ duration: reduce ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-0.5 overflow-x-auto rounded-full border border-[var(--nav-border)] bg-[var(--nav-bg)] p-1 shadow-[var(--nav-shadow)] backdrop-blur-xl"
      >
        {/* Home is the cover, not a section: it scrolls back to the top rather
            than to an id, so it never takes the active pill. It is the one icon
            in the row; the label stays for screen readers. */}
        <button
          type="button"
          onClick={goHome}
          aria-label={HOME_NAV.label}
          className="flex shrink-0 items-center justify-center rounded-full px-3 py-1.5 text-faint transition-colors duration-200 hover:text-text-secondary"
        >
          <House size={15} strokeWidth={2} aria-hidden />
        </button>
        {NAV_SECTIONS.map((section) => {
          const active = activeId === section.id;
          return (
            <button
              key={section.id}
              ref={(el) => {
                if (el) itemRefs.current.set(section.id, el);
                else itemRefs.current.delete(section.id);
              }}
              type="button"
              onClick={() => goTo(section.id)}
              aria-current={active ? "location" : undefined}
              className={[
                "relative shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                active
                  ? "text-heading"
                  : "text-faint hover:text-text-secondary",
              ].join(" ")}
            >
              {active ? (
                <motion.span
                  layoutId="nav-pill"
                  transition={{
                    duration: reduce ? 0 : 0.3,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute inset-0 rounded-full bg-btn"
                />
              ) : null}
              <span className="relative whitespace-nowrap">{section.label}</span>
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
}
