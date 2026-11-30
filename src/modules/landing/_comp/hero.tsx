"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ThemedGlyphMatrix } from "@/components/motion/glyph-matrix";
import {
  ImageViewer,
  ImageViewerClose,
  ImageViewerContent,
  ImageViewerCounter,
  ImageViewerThumbnail,
} from "@/components/motion/morphing-lightbox";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion";
import { useSectionScroll } from "@/hooks/use-section-scroll";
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
  const { goTo } = useSectionScroll();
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
      {/*
        The backdrop. A glyph matrix fills the cover behind the measure, below
        the scroll-blur layer so it fades with everything else as the panel
        climbs over it.

        It is masked twice: a radial fade keeps the centre (where the type
        sits) quiet, and a vertical fade drops it off at the bottom. Both are
        CSS masks rather than the component's own `fadeBottom`, so the effect
        survives theme changes without re-rendering the canvas.

        It is inside the hero's `pointer-events-none` wrapper and the component
        is `aria-hidden`, so it adds neither a click target nor screen-reader
        noise.
      */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,transparent_0%,black_55%),linear-gradient(to_bottom,black_40%,transparent_100%)] [mask-composite:intersect]"
      >
        <ThemedGlyphMatrix
          cellSize={16}
          mutationRate={0.02}
          interval={110}
          fadeBottom={0}
        />
      </div>

      <motion.div
        style={reduce ? undefined : { filter, opacity, scale }}
        className="col-measure"
      >
        <div className="pointer-events-auto flex flex-col">
          {/* The signature and the small avatar share one baseline row: the
              signature (155px wide, 22.4 units tall) and a 36px portrait. The
              row is `items-end` so the avatar's base lines up with the
              signature's base rather than its optical centre, which is where a
              handwritten mark actually sits.

              `overflow-visible` stays on the svg for the descender on "y", and
              the row does not clip it. */}
          <div className="flex items-end gap-3">
            {/* The mark. Each glyph is stroked on in turn, and the fill rises
                underneath once its line is most of the way drawn (80% of the
                stroke duration), so the word never sits as bare outlines.

                The width keeps the old mark's pixel scale: "rama" was 47 units
                in 68px, about 1.45px per unit. "Rama Aditya" is 107.22 units,
                so 155px holds the same scale instead of squashing the longer
                name. */}
            <svg
              role="img"
              aria-label={IDENTITY.signature}
              viewBox={SIGNATURE.viewBox}
              className="h-auto w-[155px] max-w-full text-signature"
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

            {/*
              The avatar. It only drifts: a slow vertical loop with a sine ease,
              so it reads as weightless rather than as a repeat.

              No rotation. An earlier version spun the frame to show that the
              mark was alive, and at 36px a turning face reads as a spinner, not
              as depth. A plain vertical drift is the whole effect.

              The path is signed (0 to -4px to 0 to 4px) and symmetric, so the
              turnaround at each end is smooth rather than clipped.

              Clicking it opens the portrait in a lightbox. The `motion.div`
              carries the float and the thumbnail button carries the layout
              morph, because the lightbox animates its own `motion.img` between
              the two positions and a transform on the same element would fight
              that. The float ring is therefore a sibling the morph leaves
              behind.

              The image is `aria-hidden` inside the button: the thumbnail's own
              labelled button supplies the accessible name, and the portrait
              beside a signature that already says "Rama Aditya" adds nothing
              for a screen reader to announce twice.
            */}
            <motion.div
              className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center"
              initial={reduce ? false : { y: 0 }}
              animate={reduce ? undefined : { y: [0, -4, 0, 4, 0] }}
              transition={
                reduce
                  ? undefined
                  : { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <ImageViewer
                images={[
                  {
                    id: "portrait",
                    src: "/me.jpeg",
                    alt: "Rama Aditya",
                    width: 992,
                    height: 1056,
                  },
                ]}
                label="Portrait"
                renderCaption={() => null}
              >
                <ImageViewerThumbnail
                  imageId="portrait"
                  className="h-9 w-9 rounded-full border border-line bg-transparent"
                  imageClassName="h-9 w-9 rounded-full object-cover"
                />
                <ImageViewerContent
                  header={
                    <>
                      <ImageViewerCounter />
                      <ImageViewerClose />
                    </>
                  }
                />
              </ImageViewer>
            </motion.div>
          </div>

          <div className="mt-8 text-[14px] leading-[24px] font-[450] text-faint">
            {/*
              The headline reads as a credo, so it is set as a quotation: a
              hanging opening mark in the blue accent, the sentence itself in
              italic, and a closing mark that fades in after the last
              character lands.

              The marks come from Instrument Serif, the face this project loads
              for display type, which gives them a thinner stroke than Inter's
              italic quotes and keeps them reading as decoration rather than
              punctuation the reader has to parse. They are aria-hidden and
              `not-italic`, because the surrounding h1 is italic and the marks
              are already slanted by their own face.

              The opening mark is absolutely positioned so it hangs in the
              measure's gutter instead of pushing the first word right; the
              closing mark is inline so it trails the final word wherever the
              line wraps.
            */}
            <h1 className="text-[28px] font-medium italic leading-[32px] tracking-[-0.8px] text-heading">
              {IDENTITY.headline.map((line, lineIndex) => {
                const offset =
                  lineIndex === 0
                    ? 0
                    : IDENTITY.headline[0].length;
                const isLast = lineIndex === IDENTITY.headline.length - 1;

                return (
                  <span key={line} className="relative block">
                    {lineIndex === 0 ? (
                      <motion.span
                        aria-hidden
                        initial={reduce ? false : { opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.5,
                          delay: HEADLINE_DELAY * 0.5,
                          ease: EASE_SOFT,
                        }}
                        className="pointer-events-none absolute -left-4 -top-[15px] ml-1.5 my-[0.5rem] font-display text-[40px] leading-none not-italic text-accent"
                        style={{ transformOrigin: "left bottom" }}
                      >
                        &ldquo;
                      </motion.span>
                    ) : null}
                    {Array.from(line).map((char, charIndex) => {
                      const isBrand = IDENTITY.brandSpans[lineIndex].some(
                        ([from, to]) => charIndex >= from && charIndex < to,
                      );
                      return (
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
                          className={[
                            "inline-block whitespace-pre will-change-[transform,filter]",
                            isBrand ? "text-accent" : "",
                          ].join(" ")}
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                    {isLast ? (
                      <motion.span
                        aria-hidden
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          duration: 0.4,
                          delay:
                            HEADLINE_DELAY +
                            CHAR_STAGGER * (offset + line.length),
                          ease: EASE_CHAR,
                        }}
                        className="ml-0.5 inline-block font-display text-[28px] leading-none not-italic text-accent"
                      >
                        &rdquo;
                      </motion.span>
                    ) : null}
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
                          <span
                            // href={unit.href}
                            // target="_blank"
                            // rel="noopener noreferrer"
                            className="text-heading underline decoration-dotted underline-offset-2 transition-colors hover:text-accent"
                          >
                            {unit.text}
                          </span>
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
              {/* {REACH.and}
              <a
                href={REACH.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-heading underline decoration-dotted underline-offset-2 transition-colors hover:text-accent"
              >
                {REACH.whatsapp.label}
              </a>
              {REACH.after} */}
            </p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={stage ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: BLOCK_DURATION, ease: EASE_SOFT }}
            className="mt-6 flex items-center gap-3"
          >
            {/*
              Buttons, not anchors. These used to be `<a href="#side-work">`,
              which changed the address bar and left a hash in the history, so
              a reload landed mid-page and the back button walked through
              scroll positions. `useSectionScroll` instead takes the same
              `target` the bottom nav uses and scrolls to it, leaving the route
              at `/`.

              They stay real `<button>`s for the same reason the nav items are:
              the action is a scroll, not navigation to another document, and a
              button is what a keyboard and a screen reader expect for it.
            */}
            <button
              type="button"
              onClick={() => goTo(HERO_ACTIONS.primary.target)}
              className="inline-flex h-9 items-center rounded-full bg-heading px-5 text-[13px] font-medium text-bg transition-opacity duration-200 hover:opacity-90"
            >
              {HERO_ACTIONS.primary.label}
            </button>
            <button
              type="button"
              onClick={() => goTo(HERO_ACTIONS.secondary.target)}
              className="inline-flex h-9 items-center rounded-full bg-btn px-5 text-[13px] font-medium text-heading transition-colors duration-200 hover:bg-btn-hover"
            >
              {HERO_ACTIONS.secondary.label}
            </button>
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
