"use client";

import { MotionConfig } from "motion/react";
import { FooterSection } from "@/components/layout/footer";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { BottomNav } from "./_comp/bottom-nav";
import { ExperienceSection } from "./_comp/experience";
import { Hero } from "./_comp/hero";
import { OtherSection } from "./_comp/other-section";
import { PracticeSection } from "./_comp/practice-section";
import { RecognitionSection } from "./_comp/recognition";
import { SideSection } from "./_comp/side-section";

/**
 * The page, composed in the reference's order.
 *
 * The structure that makes the page distinctive is the two-layer scroll: the
 * hero is a `sticky`, `h-screen` block pinned at the top of a `main` that is a
 * positioning context, and the panel below is a `relative z-10` block that
 * scrolls over it. That is why the cover blurs and fades as the panel climbs,
 * instead of the page simply scrolling past a normal header.
 *
 * `reducedMotion="user"` is the outer motion layer; every component that
 * animates also guards its own initial state, so the setting holds even before
 * Motion's config resolves.
 */
export function Landing() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeToggle />
      <main className="relative">
        <Hero />

        {/* The panel. `z-10` lifts it above the sticky cover; its own background
            is what hides the cover as it rises, which is the whole trick. */}
        <div className="relative z-10 bg-panel">
          <SideSection />
          <PracticeSection />
          <OtherSection />

          <div className="relative">
            <ExperienceSection />
            <RecognitionSection />
            <FooterSection />
          </div>
        </div>
      </main>

      <BottomNav />
    </MotionConfig>
  );
}
