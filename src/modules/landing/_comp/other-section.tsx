"use client";

import { CardRail, type RailCard } from "./card-rail";
import { SectionHeader } from "./section-header";
import { OTHER_WORK, SKILLS } from "../content";

/**
 * The third work block: the skills, in the same rail. It now carries a logo
 * tile like the two blocks above it, so the three read as one repeating shape
 * rather than the last one looking unfinished.
 */
export function OtherSection() {
  const cards: RailCard[] = SKILLS.map((skill) => ({
    id: skill.id,
    title: skill.title,
    caption: skill.caption,
  }));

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
      <CardRail cards={cards} label="Skills" />
    </section>
  );
}