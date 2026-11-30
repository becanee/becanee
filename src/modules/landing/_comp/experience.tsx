"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion";
import { EXPERIENCE } from "../content";

/**
 * Experience, cloned from the reference: a ruled list inside the 600px
 * measure, company on the left and role / dates on the right, each row a
 * hairline.
 *
 * Rows enter together, not one by one: the reference fades the whole block, so
 * a list this short does not stagger into the reader's way.
 */
export function ExperienceSection() {
  const reduce = useReducedMotionSafe();

  return (
    <motion.div
      id="experience"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="col-measure scroll-mt-8 pt-16"
    >
      <div className="border-t border-line pt-14">
        <p className="mb-2 text-[14px] font-medium text-heading">Experience</p>
        <div className="flex flex-col">
          {EXPERIENCE.map((item) => (
            <div
              key={`${item.company}-${item.dates}`}
              className="flex items-center justify-between gap-4 border-t border-line py-2.5 font-[450]"
            >
              <span className="text-[14px] text-heading">{item.company}</span>
              <span className="text-right text-[13px] text-faint">
                {item.role} / {item.dates}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
