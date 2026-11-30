"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion";
import { SectionHeader } from "./section-header";
import { OTHER_WORK, SKILL_GROUPS } from "../content";

/**
 * Skills, grouped by what the tools are for.
 *
 * The list is long and has no artwork, so it does not use the card rail the
 * groups above it use: a rail of full-width cards would be a rail of empty
 * placeholder panels. Pills keep the whole list on one screen, keep the groups
 * legible, and say the same thing without faking screenshots.
 *
 * Groups rise in together rather than one by one, matching the Experience
 * block: the reference fades this sort of list as a single unit.
 */
export function OtherSection() {
  const reduce = useReducedMotionSafe();

  return (
    <section
      id={OTHER_WORK.id}
      aria-labelledby={`${OTHER_WORK.id}-title`}
      className="scroll-mt-8 py-24 lg:py-32"
    >
      <SectionHeader
        logo={OTHER_WORK.logo}
        title={OTHER_WORK.title}
        tagline={OTHER_WORK.tagline}
        headingId={`${OTHER_WORK.id}-title`}
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="col-measure mt-12 gap-10"
      >
        {SKILL_GROUPS.map((group) => (
          <div key={group.id}>
            <h3 className="mb-3 text-[12px] font-medium tracking-[0.06em] uppercase text-faint">
              {group.label}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-card px-3 py-1.5 text-[13px] font-[450] text-text"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
