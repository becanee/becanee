# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Bun is the package manager (`packageManager: bun@1.4.5`); `bun.lock` is the lockfile.

```bash
bun install        # install
bun dev            # next dev (Turbopack)
bun build          # next build
bun start          # next start
```

There is no lint, format, or test setup in this repo — no ESLint/Prettier/Biome config and no test runner. Don't invent scripts for them; verify changes with `bun build` and by running the app.

Docker: multi-stage `Dockerfile` builds a Next `standalone` image (deps with Bun → build with Node 22 → `node server.js`). No build args; env is read at request time.

## What this project is

A single-page personal portfolio (Rama Aditya). It is a **pixel-cloned reproduction of a reference site** (aritro.xyz / antislop.ai.id), with the reference's own copy, names and links replaced by the owner's data. Comments throughout the source cite "antislop R-xx" rules — content rules that forbid em dashes, marketing vocabulary, and any fact (name, date, number, credential) not present in the source data. Do not introduce claims, screenshots, or metrics that aren't backed by real data. Cards without a real image render a labelled `PlaceholderImage` on purpose — that is the rule, not a TODO.

## Architecture

### The page is `src/modules/landing/`

`src/app/page.tsx` renders only `<Landing />`. Everything of substance lives in the module, not in `app/`:

- [src/modules/landing/index.tsx](src/modules/landing/index.tsx) — composes the page and owns the **two-layer scroll trick**: the hero is `sticky top-0 z-0 h-screen`; the panel below is `relative z-10 bg-panel` and scrolls *over* it, which is what makes the cover blur and fade as the panel climbs. Understand this before touching hero/scroll behaviour.
- [content.tsx](src/modules/landing/content.tsx) — **all page copy** as const objects (`IDENTITY`, `NOW`, `INTRO`, `SIDE`, `PRACTICE_ITEMS`, `SKILLS`, `EXPERIENCE`, `RECOGNITION`, `FOOTER`). Copy changes go here, not in components.
- `_comp/` — the section components. `SideSection`, `PracticeSection`, `OtherSection` are the same repeated shape (`SectionHeader` + `CardRail`), each fed from `content.tsx`. `ExperienceSection` and `RecognitionSection` are list/drawer blocks; `BottomNav` is the fixed pill nav.
- `signature.ts` — the handwritten wordmark as per-glyph SVG path data, stroked on in the hero. **Do not hand-edit the path strings**; they are generated (see its header).

### Section registry

[src/lib/sections.ts](src/lib/sections.ts) is the single source of truth for page sections. `SECTIONS` drives both `BottomNav` and the scroll spy, so nav items can't drift from real element ids. `HOME_NAV` is deliberately excluded (Home scrolls to 0, not to an id). Every id in `SECTIONS` must exist as a DOM element on the page.

### Motion and reduced motion (read before animating anything)

- Use `useReducedMotionSafe` ([src/hooks/use-reduced-motion.ts](src/hooks/use-reduced-motion.ts)), **not** Framer Motion's `useReducedMotion()`. The latter reads `matchMedia` during render, so a reduced-motion visitor gets a different tree on server vs. client and React cannot patch it. The safe hook starts `false` and flips after mount.
- The same rule applies to `SmoothScroll` (Lenis only after mount) and `ThemeToggle` (icon written after mount).
- Every animation guards `initial={reduce ? false : {...}}` and often omits the `filter` key entirely under reduced motion so no stale blur sticks.
- Shared easing/spring tokens live in [src/lib/ease.ts](src/lib/ease.ts); use those rather than ad-hoc curves.

### Styling: two palettes, one stylesheet

[src/app/globals.css](src/app/globals.css) is the whole design system. Tailwind v4 compiled by `@tailwindcss/turbopack` (no PostCSS config; registered in [next.config.ts](next.config.ts)).

- Semantic tokens (`--bg`, `--heading`, `--text`, `--panel`, `--accent`, `--nav-bg`, …) are declared in `:root` and `.dark`, then surfaced as Tailwind utilities inside `@theme inline` (`bg-panel`, `text-faint`, `border-line`, …). **Use these semantic utilities**, not raw palette values.
- A second block maps shadcn's `--color-*` names onto the same variables, so shadcn primitives inherit this theme. Some tokens are aliased on purpose and surprising: `--font-serif` is the **Borel handwriting face**, `font-display` is Instrument Serif, and `--radius-lg/xl/2xl` are all `1rem`.
- Custom layout utilities `col-measure` (600px centred column with gutter) and `rail-inset` (rail edge alignment) are defined with `@utility` here, not in config.
- Scrollbars are intentionally hidden; Lenis provides momentum. Don't add `scroll-behavior: smooth` — it fights Lenis.

### Component directories

- `src/components/ui/` — a **generated shadcn dump** (`components.json`: style `base-nova`, built on `@base-ui/react`, not Radix). Roughly 70 components exist but only a handful are actually imported (button, separator, tooltip, toast, input, etc.). Treat this as an available library: regenerate/add with `bunx shadcn add <name>`, don't hand-roll. Unused files are expected — don't delete them as "dead code".
- `src/components/motion/` — beui.dev motion components (`action-swap`, `text-reveal`, `bouncy-accordion`, `theme-toggle`). Most are currently unused but available; the active theme switch is the simpler `src/components/layout/theme-toggle.tsx`.
- `src/components/layout/` — the pieces actually wired into the page (footer, smooth-scroll, theme-toggle).

### `cn` and utilities

Class merging uses the `cn` package (compiled clsx+tailwind-merge), imported directly as `import { cn } from "cn"` in generated components and re-exported from [src/lib/utils.ts](src/lib/utils.ts) for app code. Fonts: Inter (UI), Borel (signature), Instrument Serif (display), all loaded via `next/font/google` in the root layout.

## Conventions in this codebase

- The root layout uses Next's typed `LayoutProps<"/">` helper for props; `suppressHydrationWarning` on `<html>`/`<body>` is deliberate (next-themes).
- Comments explain *why* and cite the measured reference behaviour; match that density and voice when editing. Many numbers (durations, delays, blurs) were measured from the live reference — change them only with a reason.
- Anchors to external sites carry `target="_blank" rel="noopener noreferrer"`.
- Accessibility patterns already in place: `aria-labelledby` on sections, `aria-expanded`/`aria-controls` + `inert` on the Recognition drawer, `aria-current` on the active nav item, focus-visible rings. Preserve them.

## SEO, structured data, and crawler access

Every SEO surface is a Next file convention under `src/app/`, not static files in `public/`. There is no `favicon.ico`; the icon and share card are generated.

| Path | File | Notes |
| --- | --- | --- |
| `robots.txt` | `src/app/robots.ts` | Names every AI/search crawler with `Allow: /` explicitly. Policy: this site wants to be cited, so do not add a `Disallow` for a crawler without a stated reason. |
| `sitemap.xml` | `src/app/sitemap.ts` | One entry. `lastModified` is a hardcoded date; bump it when copy changes. |
| `llms.txt` | `src/app/llms.txt/route.ts` | Hand-written `BODY` string. It duplicates facts from `content.tsx`; **update both together** or it becomes a stale second source of truth. |
| `manifest.webmanifest` | `src/app/manifest.ts` | |
| `opengraph-image`, `icon`, `apple-icon` | `src/app/*.tsx` + `next/og` | `ImageResponse`. Palette values are copied from `globals.css` because these routes cannot read CSS variables. |
| JSON-LD | `src/app/json-ld.tsx` | Rendered in `<body>` of the layout. `Organization` (Vexl) + `Person` (Rama Aditya) + `ProfilePage`, cross-linked by `@id`. Facts come from `content.tsx`. |

Two invariants here:

- **`SITE_URL` is duplicated** in `layout.tsx`, `robots.ts`, `sitemap.ts`, `json-ld.tsx`, and `llms.txt/route.ts` (each file declares its own). Change all of them together. `metadataBase` in the layout is what makes relative OG image paths absolute.
- **No em dashes** in any metadata, JSON-LD, sitemap, or `llms.txt` text (antislop R-02). `grep -rn "—" src` must stay clean.

The attributions: `title` uses a `%s | Vexl` template, `openGraph.type` is `profile` (not `website`), and `alternates.canonical` is set. Next appends a content hash query to `og:image` and the icon links on its own; that is expected and not something to "fix".

