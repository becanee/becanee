import type { MetadataRoute } from "next";

/**
 * `robots.txt`, generated so it can never drift from the site URL.
 *
 * Every named AI crawler is allowed explicitly rather than left to the
 * wildcard, for two reasons: this site wants its owner cited by assistants,
 * and a named group documents that intent if the policy is ever revisited.
 * The list is grouped by purpose so the comment says why each one is there.
 *
 * `host` is a Yandex-only directive and is harmless elsewhere.
 */
const SITE_URL = "https://vexl.dev";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Search engines: these are what put the page in results at all.
      {
        userAgent: ["Googlebot", "Bingbot", "DuckDuckBot", "YandexBot"],
        allow: "/",
      },
      // Assistants that answer with citations.
      {
        userAgent: ["ChatGPT-User", "Claude-User", "PerplexityBot"],
        allow: "/",
      },
      // Crawlers that collect for training or grounding.
      {
        userAgent: [
          "GPTBot",
          "ClaudeBot",
          "anthropic-ai",
          "CCBot",
          "Google-Extended",
          "Applebot-Extended",
          "meta-externalagent",
        ],
        allow: "/",
      },
      // Everything else, including link-preview fetchers.
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
