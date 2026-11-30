"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion";
import { HERO_ACTIONS, IDENTITY, INTRO, NOW, REACH } from "../content";
import { SIGNATURE } from "../signature";

/**
 * The cover, cloned from the reference's own entrance.
 *
 * Two things run here, and the reference keeps them separate:
 *
 * 1. On load the hero assembles top to bottom. The signature is stroked on
 *    glyph by glyph while its fill rises underneath; the headline blurs in one
 *    character at a time; the two standfirst lines blur in one word at a time
 *    (not per character, which is the part that is easy to miss); the prose and
 *    the buttons then arrive as whole blocks, gated on the standfirst finishing
 *    so the order cannot be lost to a slow frame.
 *
 * 2. On scroll the sticky cover blurs, fades and very slightly shrinks as the
 *    panel rises over it. That is separate from the entrance and runs off
 *    `scrollY`.
 *
 * Every number below was measured off the live reference rather than eyeballed:
 * its shipped JS for the durations and delays, and frame samples of its
 * rendered output for the char spacing and the block hand-off.
 */

/** The reference's soft-entrance curve, used by every block below the headline. */
const EASE_SOFT = [0.25, 0.4, 0.25, 1] as const;
/** Headline character travel, the same curve the reference's sampled frames fit. */
const EASE_CHAR = "easeOut" as const;

const CHAR_DURATION = 0.5;
const CHAR_STAGGER = 0.025;
const HEADLINE_DELAY = 0.15;
const WORD_DURATION = 0.4;
const WORD_STAGGER = 0.05;
const BLOCK_DURATION = 0.5;

type Segment =
  | { type: "text"; text: string }
  | { type: "strong"; label: string }
  | { type: "link"; label: string; href: string };

type Unit = {
  key: string;
  text: string;
  isSpace: boolean;
  delay: number;
  href?: string;
};

/**
 * Turns a line's segments into the reference's animation units: each word is
 * one unit, a link or a company name is one unit whatever its length, and the
 * whitespace between them is rendered but never counted, so the 50ms stagger
 * steps only on things the reader can actually see move.
 */
function toUnits(segments: Segment[], startIndex: number) {
  let index = startIndex;
  const units: Unit[] = [];

  segments.forEach((segment, segmentIndex) => {
    if (segment.type === "text") {
      segment.text.split(/(\s+)/).forEach((part, partIndex) => {
        if (!part) return;
        const key = `t${segmentIndex}-${partIndex}`;
        if (/^\s+$/.test(part)) {
          units.push({ key, text: part, isSpace: true, delay: 0 });
        } else {
          units.push({ key, text: part, isSpace: false, delay: WORD_STAGGER * index });
          index += 1;
        }
      });
      return;
    }

    const key = `u${index}`;
    units.push({
      key,
      text: segment.label,
      isSpace: false,
      delay: WORD_STAGGER * index,
      href: segment.type === "link" ? segment.href : undefined,
    });
    index += 1;
  });

  return { units, nextIndex: index };
}

const STAND_FIRST: Segment[] = [
  { type: "text", text: NOW.current.before },
  { type: "link", label: NOW.current.link.label, href: NOW.current.link.href },
  { type: "text", text: NOW.current.after },
];

const STAND_SECOND: Segment[] = [
  { type: "text", text: NOW.previous.before },
  { type: "strong", label: NOW.previous.year },
  { type: "text", text: NOW.previous.after },
];

const FIRST_LINE = toUnits(STAND_FIRST, 0);
const SECOND_LINE = toUnits(STAND_SECOND, FIRST_LINE.nextIndex);

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollY } = useScroll();

  const blur = useTransform(scrollY, [0, 560], [0, 11], { clamp: true });
  const filter = useTransform(blur, (v) => `blur(${v}px)`);
  const opacity = useTransform(scrollY, [0, 480], [1, 0], { clamp: true });
  const scale = useTransform(scrollY, [0, 560], [1, reduce ? 1 : 0.97], { clamp: true });
  const chevronOpacity = useTransform(scrollY, [0, 160], [1, 0], { clamp: true });

  /** The blocks below the headline wait for it to finish before they start. */
  const [headlineDone, setHeadlineDone] = useState(false);
  const stage = reduce || headlineDone;

  const charCount = IDENTITY.headline.reduce((total, line) => total + line.length, 0);
  const headlineEnd =
    HEADLINE_DELAY + CHAR_STAGGER * (charCount - 1) + CHAR_DURATION;

  useEffect(() => {
    if (reduce) return;
    const timer = setTimeout(() => setHeadlineDone(true), headlineEnd * 1000);
    return () => clearTimeout(timer);
  }, [reduce, headlineEnd]);

  return (
    <div
      ref={ref}
      className="pointer-events-none sticky top-0 z-0 flex h-screen items-center"
    >
      <motion.div
        style={reduce ? undefined : { filter, opacity, scale }}
        className="col-measure"
      >
        <div className="pointer-events-auto flex flex-col">
          {/* The mark. Each glyph is stroked on in turn, and the fill rises
              underneath once its line is most of the way drawn (80% of the
              stroke duration), so the word never sits as bare outlines. */}
          <svg
            role="img"
            aria-label={IDENTITY.signature}
            viewBox={SIGNATURE.viewBox}
            className="w-[68px] text-signature"
            style={{ overflow: "visible" }}
          >
            {SIGNATURE.paths.map((d, index) => (
              <motion.path
                key={index}
                d={d}
                fill="currentColor"
                stroke="currentColor"
                strokeWidth={0.5}
                initial={reduce ? false : { pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{
                  pathLength: {
                    duration: 1.5,
                    delay: 0.05 * index,
                    ease: "easeInOut",
                  },
                  fillOpacity: {
                    duration: 0.5,
                    delay: 0.05 * index + 1.2,
                  },
                }}
              />
            ))}
          </svg>

          <div className="mt-8 text-[14px] leading-[24px] font-[450] text-faint">
            <h1 className="text-[28px] font-medium leading-[32px] tracking-[-0.8px] text-heading">
              {IDENTITY.headline.map((line, lineIndex) => {
                const offset =
                  lineIndex === 0
                    ? 0
                    : IDENTITY.headline[0].length;
                return (
                  <span key={line} className="block">
                    {Array.from(line).map((char, charIndex) => (
                      <motion.span
                        key={`${lineIndex}-${charIndex}`}
                        initial={
                          reduce ? false : { opacity: 0, filter: "blur(12px)", y: 10 }
                        }
                        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                        transition={{
                          duration: CHAR_DURATION,
                          delay: HEADLINE_DELAY + CHAR_STAGGER * (offset + charIndex),
                          ease: EASE_CHAR,
                        }}
                        className="inline-block whitespace-pre will-change-[transform,filter]"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                );
              })}
            </h1>

            <div className="mt-4 flex flex-col gap-1">
              {[FIRST_LINE.units, SECOND_LINE.units].map((units, lineIndex) => (
                <p key={lineIndex}>
                  {units.map((unit) =>
                    unit.isSpace ? (
                      <span key={unit.key}>{unit.text}</span>
                    ) : (
                      <motion.span
                        key={unit.key}
                        initial={
                          reduce ? false : { opacity: 0, y: 10, filter: "blur(8px)" }
                        }
                        animate={
                          stage ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined
                        }
                        transition={{
                          duration: WORD_DURATION,
                          delay: unit.delay,
                          ease: EASE_SOFT,
                        }}
                        className="inline-block"
                      >
                        {unit.href ? (
                          <a
                            href={unit.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-heading underline decoration-dotted underline-offset-2 transition-colors hover:text-accent"
                          >
                            {unit.text}
                          </a>
                        ) : (
                          unit.text
                        )}
                      </motion.span>
                    ),
                  )}
                </p>
              ))}
            </div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={stage ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: BLOCK_DURATION, ease: EASE_SOFT }}
            className="mt-8 flex flex-col gap-5 text-[14px] leading-[24px] text-muted"
          >
            <p>{INTRO[0]}</p>
            <p>{INTRO[1]}</p>
            <p>
              {REACH.before}
              <a
                href={REACH.telegram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-heading underline decoration-dotted underline-offset-2 transition-colors hover:text-accent"
              >
                {REACH.telegram.label}
              </a>
              {REACH.and}
              <a
                href={REACH.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-heading underline decoration-dotted underline-offset-2 transition-colors hover:text-accent"
              >
                {REACH.whatsapp.label}
              </a>
              {REACH.after}
            </p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={stage ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: BLOCK_DURATION, ease: EASE_SOFT }}
            className="mt-6 flex items-center gap-3"
          >
            <a
              href={HERO_ACTIONS.primary.href}
              className="inline-flex h-9 items-center rounded-full bg-heading px-5 text-[13px] font-medium text-bg transition-opacity duration-200 hover:opacity-90"
            >
              {HERO_ACTIONS.primary.label}
            </a>
            <a
              href={HERO_ACTIONS.secondary.href}
              className="inline-flex h-9 items-center rounded-full bg-btn px-5 text-[13px] font-medium text-heading transition-colors duration-200 hover:bg-btn-hover"
            >
              {HERO_ACTIONS.secondary.label}
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* The scroll cue: it fades out over the first 160px and bobs while it
          is still on screen. */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { opacity: chevronOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-faint"
      >
        <motion.svg
          animate={reduce ? undefined : { y: [0, 5, 0] }}
          transition={
            reduce ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </motion.svg>
      </motion.div>
    </div>
  );
}
