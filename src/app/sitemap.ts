import type { MetadataRoute } from "next";

/**
 * The sitemap. There is one page, so the list has one entry.
 *
 * `lastModified` is a fixed date rather than the build time: a static
 * portfolio does not change on every deploy, and a timestamp that moves every
 * build teaches crawlers to ignore it. Update this date when the copy changes.
 */
const SITE_URL = "https://vexl.dev";
const LAST_MODIFIED = new Date("2026-12-01");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/og-card.jpg`, `${SITE_URL}/me.jpeg`],
    },
  ];
}
