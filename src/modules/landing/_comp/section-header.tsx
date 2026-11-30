"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion";

/**
 * The centred company header the reference repeats above each work block: a
 * rounded logo tile, the name, a one-line tagline, then a dot-separated meta
 * row (role · dates · link), all inside the 600px measure.
 *
 * It rises 24px and fades in once when it enters view, which is the reference's
 * own entrance for this block.
 */
export function SectionHeader({
  logo,
  title,
  tagline,
  meta,
  headingId,
  children,
}: {
  logo: { text: string; label: string };
  title: string;
  tagline: string;
  meta?: {
    role?: string;
    dates?: string;
    link?: { label: string; href: string };
  };
  /** The id the section's `aria-labelledby` points at. */
  headingId?: string;
  children?: ReactNode;
}) {
  const reduce = useReducedMotionSafe();
  const parts: ReactNode[] = [];

  if (meta?.role) parts.push(<span key="role">{meta.role}</span>);
  if (meta?.dates) parts.push(<span key="dates">{meta.dates}</span>);
  if (meta?.link) {
    parts.push(
      <a
        key="link"
        href={meta.link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-0.5 text-heading underline decoration-dotted underline-offset-2 transition-colors hover:text-accent"
      >
        {meta.link.label}
        <ExternalArrow />
      </a>,
    );
  }

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="col-measure items-center text-center"
    >
      <div
        aria-hidden
        className="mb-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-[14px] border border-line bg-card font-display text-[22px] text-heading shadow-sm"
      >
        {logo.text}
        <span className="sr-only">{logo.label}</span>
      </div>

      <h2
        id={headingId}
        className="text-[22px] font-medium tracking-[-0.5px] text-heading lg:text-[26px]"
      >
        {title}
      </h2>

      <p className="mt-1.5 text-[14px] text-muted lg:text-[15px]">{tagline}</p>

      {parts.length > 0 ? (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] text-faint">
          {parts.map((part, index) => (
            <span key={index} className="inline-flex items-center gap-2">
              {index > 0 ? <span className="text-ghost">·</span> : null}
              {part}
            </span>
          ))}
        </div>
      ) : null}

      {children ? (
        <p className="mt-6 text-[13px] text-faint">{children}</p>
      ) : null}
    </motion.div>
  );
}

function ExternalArrow() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}
