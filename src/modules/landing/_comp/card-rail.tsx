"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion";

export type RailCard = {
  id: string;
  title: string;
  caption?: string;
  /**
   * A real image, if one exists. Cards without it show a labelled placeholder.
   * `position` is the CSS object-position; a wide screenshot in a 16:10 box is
   * cropped, and the left edge is where a dashboard's navigation lives.
   */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    position?: string;
  };
  href?: string;
  /** Text on the call to action. Defaults to "Read case study". */
  linkLabel?: string;
};

/**
 * The horizontal card rail, cloned from the reference.
 *
 * Cards are fixed at 88vw and capped at 1024px, snap to centre, and are laid
 * out 16px apart inside a scroller whose inline padding lines the first card
 * up with the page's 1024px measure (`.rail-inset`). Each card enters with the
 * reference's own settle: rise 20px, scale from 0.985.
 *
 * Cards without a screenshot render a labelled placeholder rather than a fake
 * image, so the page never presents invented work as real (antislop R-38).
 */
export function CardRail({
  cards,
  label,
}: {
  cards: readonly RailCard[];
  label: string;
}) {
  const reduce = useReducedMotionSafe();

  return (
    <motion.div
      role="region"
      aria-label={label}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      className="rail-inset mt-14 flex w-full snap-x snap-proximity gap-4 overflow-x-auto overscroll-x-contain pb-4"
    >
      {cards.map((card) => (
        <motion.div
          key={card.id}
          variants={{
            hidden: reduce
              ? { opacity: 1 }
              : { opacity: 0, y: 20, scale: 0.985 },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: reduce ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] },
            },
          }}
          className="w-[88vw] max-w-[1024px] shrink-0 snap-center will-change-transform"
        >
          <CardInner card={card} />
        </motion.div>
      ))}
    </motion.div>
  );
}

function CardInner({ card }: { card: RailCard }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(card.image) && !failed;

  const body = (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-[0.5px] border-image-border">
      {showImage && card.image ? (
        <Image
          src={card.image.src}
          alt={card.image.alt}
          width={card.image.width}
          height={card.image.height}
          sizes="(min-width: 1024px) 1024px, 88vw"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          style={{ objectPosition: card.image.position ?? "top" }}
          onError={() => setFailed(true)}
        />
      ) : (
        <PlaceholderImage title={card.title} />
      )}

      {showImage ? (
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5" />
      ) : null}

      {showImage ? (
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-black backdrop-blur-sm">
          {card.linkLabel === "Open demo" ? "Demo" : "Case study"}
        </span>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3
          className={[
            "text-[15px] font-medium tracking-[-0.2px]",
            showImage ? "text-white" : "text-heading",
          ].join(" ")}
        >
          {card.title}
        </h3>
        {card.caption ? (
          <p
            className={[
              "mt-1 text-[13px]",
              showImage ? "text-white/85" : "text-muted",
            ].join(" ")}
          >
            {card.caption}
          </p>
        ) : null}
        {card.href ? (
          <span
            className={[
              "mt-1 inline-flex items-center gap-1.5 text-[13px] font-medium",
              showImage ? "text-white/85" : "text-muted",
            ].join(" ")}
          >
            {card.linkLabel ?? "Read case study"}
            <span className="transition-transform duration-200 group-hover:translate-x-0.5">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </span>
        ) : null}
      </div>
    </div>
  );

  return card.href ? (
    <a
      href={card.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {body}
    </a>
  ) : (
    <div className="group relative block">{body}</div>
  );
}

/**
 * The honest stand-in for a screenshot this repo does not have. It is a hatched
 * card on the surface colour with the work's name in the middle and a plain
 * note that the image is pending, so no reader mistakes it for a finished case
 * study.
 */
export function PlaceholderImage({ title }: { title: string }) {
  return (
    <div
      aria-hidden
      className="flex h-full w-full flex-col items-center justify-center gap-2 bg-card px-6 text-center"
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 14px)",
        backgroundSize: "auto",
      }}
    >
      <span className="rounded-full border border-line-strong bg-bg px-2.5 py-1 text-[11px] font-medium text-faint">
        Image pending
      </span>
      <span className="max-w-[28ch] text-[15px] font-medium tracking-[-0.2px] text-heading">
        {title}
      </span>
    </div>
  );
}
