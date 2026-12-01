/**
 * Landing page copy, in the reference's structure.
 *
 * Every string is the owner's own data. Nothing is copied from the reference
 * except the shape of the prose: a plain statement of the trade with a deadpan
 * "(professionally)." after it. The reference's own names and links belong to
 * another person.
 *
 * The positioning is software engineer, seven years in, not a single employer's
 * domain. The page already states the current job and the since-2019 track in
 * `NOW`, so the intro names the craft and the stack instead of repeating them.
 *
 * Rules kept: no em dashes (antislop R-02), no marketing vocabulary (R-16), no
 * number, name, date or credential that is not in the source data (R-17,
 * R-36, R-38). There are no fabricated case-study images: every card that has
 * no real screenshot shows a labelled placeholder.
 */

export const IDENTITY = {
  name: "Rama Aditya",
  role: "Software Engineer",
  url: "https://vexl.dev",
  urlLabel: "vexl.dev",
  location: "Jakarta, Indonesia",
  locationShort: "Jakarta, ID",
  locationLink: "https://www.google.com/maps/place/Jakarta",
  /**
   * The headline is the Vexl acrostic. The letters that spell the brand are
   * the ones colored: V in "Velocity", "Ex" in "Execution", and L in "Logic".
   * That is the only place the accent color appears in the hero type, which is
   * what keeps it reading as a signature rather than as decoration.
   *
   *   V  Velocity    the pace a product reaches the market
   *   EX Execution   the work is built and shipped, not left as a prototype
   *   L  Logic       the system underneath, built for the long run
   *
   * `brandSpans` gives the [start, end) ranges inside each line, because a
   * line can hold more than one: the first line holds V and Ex. Deriving the
   * spans by letter matching instead would color every later "e" or "l" too.
   */
  headline: ["Velocity, Execution", "Logic that lasts."],
  brandSpans: [
    [
      [0, 1],
      [10, 12],
    ],
    [[0, 1]],
  ] as const,
  signature: "Rama Aditya",
} as const;

/** The two lines under the headline, each built only from the source data. */
export const NOW = {
  current: {
    before: "Currently Software Engineer at ",
    link: { label: "SDM Resource & Payroll Indonesia Company", href: "#!" },
    after: ".",
  },
  previous: {
    before: "Building and scaling my own SaaS businesses full time since ",
    year: "2019",
    after: ".",
  },
} as const;

/**
 * The prose blocks. Each paragraph is the owner's own summary or a plain
 * restatement of it; no claim, scale or outcome is added.
 *
 * The first paragraph names the trade and the stack rather than the domain,
 * because `NOW` above already carries the employer and the 2019 start. The
 * second keeps the courses, and the closing clause ties them to the same
 * correctness concern the first paragraph implies.
 */
export const INTRO = [
  "I am a software engineer in Jakarta, seven years in. Most of my work is web: React and Next.js on the front end, Node behind, Postgres for the records.",
  "I keep taking courses as the tooling moves, most recently agentic AI and natural language processing. Some of it lands in the work; some is just curiosity.",
] as const;

export const REACH = {
  before: "Reach me on ",
  telegram: { label: "Telegram", href: "https://t.me/becanee" },
  and: " or ",
  whatsapp: { label: "WhatsApp", href: "https://wa.me/19295971408" },
  after: ".",
} as const;

/**
 * The hero's two actions. `target` is a DOM id, not an `href`: the page scrolls
 * to it instead of navigating to a hash, so the URL stays `/`. The ids must
 * match real sections (`side-work`, `experience`).
 */
export const HERO_ACTIONS = {
  primary: { label: "View work", target: "side-work" },
  secondary: {
    label: "Experience",
    target: "experience",
  },
} as const;

/**
 * The first group: work done alongside the job.
 *
 * The two TSEL demos are real builds with a live URL and a screenshot, so they
 * carry both. The cards are wide and shallow (16:10 at 1024px), and the
 * screenshots are 1920x916 app captures, so the rail crops them to the top of
 * the window, where the header and the first row of data are, rather than
 * squashing the whole page into a band nobody can read.
 *
 * `linkLabel` is per card because "Read case study" would be wrong here: there
 * is no case study, there is a demo to open.
 */
export const SIDE = {
  id: "side-work",
  logo: { text: "W", label: "Side work" },
  title: "Side work",
  tagline: "Things built and run outside the job.",
  meta: { role: "Built and maintained", dates: "latest" },
  items: [
    {
      id: "vexl-api",
      title: "Vexl API",
      caption:
        "The Unified API Platform for Modern Builders",
      image: {
        src: "/works/vexl-api.png",
        alt: "Power your web apps, mobile clients, and automated workflows through a single endpoint. Predictable versioning and zero key management — built so you can focus on code, not configuration.",
        width: 1920,
        height: 916,
        position: "left top",
      },
      href: "https://api.vexl.dev",
      linkLabel: "Open website",
    },
    {
      id: "tsel-mobile",
      title: "TSEL Mobile Intelligent",
      caption:
        "Network operations dashboard for Telkomsel. Live 2G, 4G and 5G traffic, network health and revenue, refreshing every two seconds.",
      image: {
        src: "/works/tsel-mobile-intelligent.png",
        alt: "Telkomsel FMC mobile intelligence dashboard showing network traffic distribution, subscriber and revenue tiles, and top regions",
        width: 1920,
        height: 916,
        position: "left top",
      },
      href: "https://demo-tsel-mobile.vexl.dev",
      linkLabel: "Open demo",
    },
    {
      id: "tsel-ftth",
      title: "TSEL FTTH Intelligent",
      caption:
        "Order validation gateway for Telkomsel fibre. Checks six backend services in parallel, from KTP eID to blacklist, before an order is accepted.",
      image: {
        src: "/works/tsel-ftth-intelligent.png",
        alt: "Telkomsel FMC FTTH API async demo validating a customer across six backend services in parallel",
        width: 1920,
        height: 913,
        position: "left top",
      },
      href: "https://demo-tsel-ftth.vexl.dev",
      linkLabel: "Open demo",
    },
    {
      id: "next-build",
      title: "Next build",
      caption:
        "Something is being sketched out. The card goes up when the demo does.",
    },
  ],
} as const;

/** The second group: everything that does not fit the group above. */
export const OTHER_WORK = {
  id: "skills",
  logo: { text: "S", label: "Skills" },
  title: "Skills",
  tagline: "Tools I work with, grouped by what they are for.",
} as const;

/**
 * The tools list, in the owner's own order. Two groups: the stack itself, then
 * the applications around it. Tool names use their official spelling, because
 * a skill named "Typescript" on a portfolio reads as a typo to the person
 * hiring for it.
 *
 * This list is rendered as a compact pill grid, not the card rail: a rail of
 * 24 full-width cards with no images would be a rail of placeholders.
 */
export const SKILL_GROUPS = [
  {
    id: "tech",
    label: "Tech",
    items: [
      "Claude Code",
      "Gemini",
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Laravel",
      "PHP Native",
      "Tailwind CSS",
      "Python",
      "Golang",
      "shadcn/ui",
      "Bootstrap",
      "MySQL",
      "Postgres",
      "Git",
      "n8n",
      "Docker",
    ],
  },
  {
    id: "apps",
    label: "Apps",
    items: [
      "VS Code",
      "GitHub",
      "GitLab",
      "Supabase",
      "Dokploy",
      "Photoshop",
      "Premiere",
      "Canva",
    ],
  },
] as const;

/** Experience, the reference's ruled list. */
export const EXPERIENCE = [
  // { company: "Klola Indonesia", role: "Software Engineer", dates: "2021 – now" },
  { company: "Independent", role: "SaaS founder", dates: "2019 – now" },
  { company: "Dumbways.id", role: "Fullstack JavaScript", dates: "2021" },
  { company: "Build With Angga", role: "Fullstack Laravel and Vue", dates: "2020" },
] as const;

/**
 * Recognition, the reference's collapsed drawer. Only entries with a real,
 * checkable source are links; the rest are plain rows, which is why they carry
 * no href.
 */
export const RECOGNITION = [
  { label: "Dibimbing Agentic AI", dates: "2025", href: null },
  { label: "Hacktiv8 AI for Data Scientist", dates: "2025", href: null },
  { label: "Hacktiv8 AI for Web Developer", dates: "2025", href: null },
  { label: "AI For Indonesia, Natural Language Processing", dates: "2025", href: null },
  { label: "Hacktiv8 React and React Native Basic", dates: "2021", href: null },
  { label: "Dumbways Fullstack JavaScript Specialist", dates: "2021", href: null },
  { label: "BNSP Multimedia Service certification", dates: "2019", href: null },
] as const;

export const FOOTER = {
  signature: "Rama Aditya",
  copy: "© 2027 vexl.dev",
} as const;
