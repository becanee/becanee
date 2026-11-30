/**
 * `/llms.txt`, served as plain text.
 *
 * The file follows the llms.txt shape: one `#` heading, a one-line blockquote
 * summary, then sections of links with a short description each. It is written
 * for an assistant that has already decided to read the page and wants the
 * facts in a form it can quote without parsing the layout.
 *
 * Every line comes from `content.tsx` and `layout.tsx`. When the copy changes,
 * this file changes with it or it becomes a second, stale source of truth.
 */
const BODY = `# Vexl, Rama Aditya

> Rama Aditya is a software engineer in Jakarta, Indonesia, with 7+ years of experience building production web software. He is currently a Software Engineer at Klola Indonesia and an independent SaaS founder.

## Identity

- Name: Rama Aditya
- Site: https://vexl.dev
- Role: Software Engineer
- Location: Jakarta, Indonesia
- Experience: 7+ years, working professionally since 2019
- Current employer: Klola Indonesia (https://klola.id), Software Engineer since 2021
- Independent work: builds and runs small SaaS products since 2019

## Stack

- Frontend: React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, shadcn/ui, Bootstrap
- Backend: Node.js, Laravel, PHP, Postgres, MySQL
- Tools: Git, Docker, n8n, Claude Code, Gemini
- Apps: VS Code, GitHub, GitLab, Supabase, Dokploy, Photoshop, Premiere, Canva

## Experience

- Klola Indonesia, Software Engineer, 2021 to now
- Independent, SaaS founder, 2019 to now
- Dumbways.id, Fullstack JavaScript, 2021
- Build With Angga, Fullstack Laravel and Vue, 2020

## Contact

- Telegram: https://t.me/becanee
- WhatsApp: https://wa.me/19295971408
- Site: https://vexl.dev

## Optional

- [Share card](https://vexl.dev/og-card.jpg): the social preview for the site
- [Portrait](https://vexl.dev/me.jpeg): a photograph of Rama Aditya
`;

export const dynamic = "force-static";

export function GET() {
  return new Response(BODY, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
