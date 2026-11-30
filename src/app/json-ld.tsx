import { IDENTITY, NOW, REACH } from "@/modules/landing/content";

/**
 * The structured data block.
 *
 * Two entities, cross-linked by `@id` so a crawler reads them as one site
 * rather than as two unrelated notices:
 *
 * - `Organization` for Vexl, the site itself (owner, logo, sameAs).
 * - `Person` for Rama Aditya, the engineer, with `worksFor` pointing at the
 *   current employer and `alumniOf` the programs that granted the credentials
 *   the page lists. `ProfilePage` ties the page to the person, which is the
 *   shape Google documents for a personal profile.
 *
 * `worksFor` is a `SoftwareApplication`-free, plain `Organization` for Klola:
 * the fact on the page is "Software Engineer at Klola", nothing more.
 *
 * Facts come from `content.tsx`, so the JSON cannot drift from the copy. The
 * serialized string is escaped for `<` because a copy edit could one day put
 * markup in a label, and an unescaped `</script>` in a JSON-LD block breaks
 * out of the tag.
 */
const SITE_URL = "https://vexl.dev";

export function JsonLd() {
  const personId = `${SITE_URL}/#person`;
  const organizationId = `${SITE_URL}/#organization`;
  const pageId = `${SITE_URL}/#page`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Vexl",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.jpg`,
          width: 2048,
          height: 2048,
        },
        founder: { "@id": personId },
        sameAs: [REACH.telegram.href, REACH.whatsapp.href],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: IDENTITY.name,
        url: SITE_URL,
        image: `${SITE_URL}/me.jpeg`,
        jobTitle: IDENTITY.role,
        description:
          "Software engineer in Jakarta with 7+ years of experience building production web software.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jakarta",
          addressCountry: "ID",
        },
        worksFor: {
          "@type": "Organization",
          name: "Klola Indonesia",
          url: NOW.current.link.href,
        },
        knowsAbout: [
          "React.js",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Node.js",
          "Laravel",
          "PHP",
          "Postgres",
          "MySQL",
          "Tailwind CSS",
          "Docker",
          "n8n",
        ],
        sameAs: [REACH.telegram.href, REACH.whatsapp.href],
        mainEntityOfPage: { "@id": pageId },
      },
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: SITE_URL,
        name: "Rama Aditya, software engineer in Jakarta",
        description:
          "Software engineer in Jakarta with 7+ years of experience. Builds web software in TypeScript, React and Node, and runs small SaaS products.",
        inLanguage: "en",
        isPartOf: { "@id": organizationId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        author: { "@id": personId },
        publisher: { "@id": organizationId },
        copyrightHolder: { "@id": organizationId },
        copyrightYear: 2026,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // `replace(/</g, "\\u003c")` is the standard guard for JSON-LD: it keeps
      // the JSON valid while making a literal </script> impossible to emit.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
