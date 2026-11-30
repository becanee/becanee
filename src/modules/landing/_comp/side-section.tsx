"use client";

import { CardRail, type RailCard } from "./card-rail";
import { SectionHeader } from "./section-header";
import { SIDE } from "../content";

/**
 * The second work block. Same shape as the first, which is the reference's
 * repetition, not an accident: each company is a header plus a rail.
 */
export function SideSection() {
  const cards: RailCard[] = SIDE.items.map((item) => ({
    id: item.id,
    title: item.title,
    caption: item.caption,
    image: "image" in item ? item.image : undefined,    href: "href" in item ? item.href : undefined,
    linkLabel: "linkLabel" in item ? item.linkLabel : undefined,
  }));

  return (
    <section
      id={SIDE.id}
      aria-labelledby={`${SIDE.id}-title`}
      className="scroll-mt-8 py-24 lg:py-32"
    >
      <SectionHeader
        logo={SIDE.logo}
        title={SIDE.title}
        tagline={SIDE.tagline}
        meta={SIDE.meta}
        headingId={`${SIDE.id}-title`}
      />
      <CardRail cards={cards} label="Side work" />
    </section>
  );
}