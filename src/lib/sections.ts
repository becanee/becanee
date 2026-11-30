/**
 * The page's section registry, shared by the bottom nav and the footer so their
 * lists cannot drift apart.
 *
 * The page follows the reference's organisation: one section per company or
 * group of work. Every id here exists as an element on the landing page, so
 * every nav item has a real destination (antislop R-24).
 */
export const SECTIONS = [
  { id: "side-work", index: "01", label: "Side work" },
  { id: "journey", index: "02", label: "Journey" },
  { id: "skills", index: "03", label: "Skills" },
] as const;

export type Section = (typeof SECTIONS)[number];
export type SectionId = Section["id"];

/** Ids only, for scroll-spy consumers that take `string[]`. */
export const SECTION_IDS: string[] = SECTIONS.map((section) => section.id);

/**
 * The pill nav's leading item. It is the cover rather than an in-page section,
 * so it stays out of `SECTIONS`: the scroll spy must never report it as active,
 * and it scrolls to the top instead of to an id.
 */
export const HOME_NAV = { label: "Home" } as const;

/** The bottom pill nav's items: every section, in page order. */
export const NAV_SECTIONS = SECTIONS;

/** The in-page blocks that are not part of the pill nav. */
export const EXTRA_SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "recognition", label: "Recognition" },
] as const;
