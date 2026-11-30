"use client";

import { CardRail, type RailCard } from "./card-rail";
import { SectionHeader } from "./section-header";
import { PRACTICE, PRACTICE_ITEMS } from "../content";

/**
 * The third work block: the courses and programs, kept in the reference's
 * card-rail shape even though the material is a list of courses. Each card
 * carries the program and its organizer and month, so the rail still reads as
 * dated material rather than as projects.
 */
export function PracticeSection() {
  const cards: RailCard[] = PRACTICE_ITEMS.map((item) => ({
    id: item.id,
    title: item.title,
    caption: item.caption,
  }));

  return (
    <section
      id={PRACTICE.id}
      aria-labelledby={`${PRACTICE.id}-title`}
      className="scroll-mt-8 py-24 lg:py-32"
    >
      <SectionHeader
        logo={PRACTICE.logo}
        title={PRACTICE.title}
        tagline={PRACTICE.tagline}
        meta={PRACTICE.meta}
        headingId={`${PRACTICE.id}-title`}
      />
      <CardRail cards={cards} label="Courses and programs" />
    </section>
  );
}