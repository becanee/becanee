/**
 * Landing page copy, in the reference's structure.
 *
 * Every string is the owner's own data. Nothing is copied from the reference
 * except the shape of the prose ("Moving Rectangles around (professionally)."
 * becomes "Moving payroll forward (professionally)."), because the reference's
 * own names and links belong to another person.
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
   * The reference's headline is a self-aware joke about the job as a designer.
   * The equivalent here is a joke about the job as a payroll engineer, which is
   * what the Work section below proves.
   */
  headline: ["Moving payroll forward", "(professionally)."],
  signature: "rama",
} as const;

/** The two lines under the headline, each built only from the source data. */
export const NOW = {
  current: {
    before: "Currently Software Engineer at ",
    link: { label: "Klola", href: "https://klola.id" },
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
 */
export const INTRO = [
  "I build payroll, HR, and performance software. Mostly on the unglamorous parts right now, the runs, the records, and the audit trail nobody sees until it is wrong.",
  "Part-time learner. I keep going back to courses and certifications as the tooling moves, and lately mostly around AI and how it fits into systems that already have to be correct.",
] as const;

export const REACH = {
  before: "Reach me on ",
  telegram: { label: "Telegram", href: "https://t.me/becanee" },
  and: " or ",
  whatsapp: { label: "WhatsApp", href: "https://wa.me/19295971408" },
  after: ".",
} as const;

export const HERO_ACTIONS = {
  primary: { label: "View work", href: "#side-work" },
  secondary: {
    label: "Experience",
    href: "#experience",
  },
} as const;

/**
 * The first group: work done alongside the job. Each card is a labelled
 * placeholder because there is no screenshot and no public case study for it.
 */
export const SIDE = {
  id: "side-work",
  logo: { text: "W", label: "Side work" },
  title: "Side work",
  tagline: "Things built and run outside the job.",
  meta: { role: "Built and maintained", dates: "2019 – now" },
  items: [
    { id: "saas", title: "SaaS builds", caption: "Small products built and run end to end." },
    { id: "automation", title: "Automation", caption: "Wiring workflows together with n8n and scripts." },
    { id: "tools", title: "Internal tools", caption: "Small apps made for one job, used daily." },
  ],
} as const;

/**
 * The second group: courses and programs, newest first. This is the content the
 * owner approved as the "Journey" register; here it takes the card-rail shape.
 */
export const PRACTICE = {
  id: "journey",
  logo: { text: "J", label: "Journey" },
  title: "Journey",
  tagline: "Courses and programs, newest first.",
  meta: { role: "Continuing education", dates: "2018 – 2025" },
} as const;

export const PRACTICE_ITEMS = [
  { id: "dibimbing-2025", title: "Agentic AI", caption: "Dibimbing.id · November 2025" },
  { id: "hacktiv-data-2025", title: "AI for Data Scientist", caption: "Hacktiv8 Indonesia · August 2025" },
  { id: "hacktiv-web-2025", title: "AI for Web Developer", caption: "Hacktiv8 Indonesia · June 2025" },
  { id: "aifi-2025", title: "Natural Language Processing", caption: "AI For Indonesia · February 2025" },
  { id: "dumbways-2021", title: "Fullstack JavaScript Specialist", caption: "Dumbways.id · May 2021" },
  { id: "hacktiv-react-2021", title: "React and React Native Basic", caption: "Hacktiv8 Indonesia · January 2021" },
  { id: "bwa-2020", title: "Fullstack Laravel and Vue", caption: "Build With Angga · October 2020" },
  { id: "bnsp-2019", title: "Multimedia Service", caption: "BNSP · July 2019" },
  { id: "lspr-2018", title: "Design", caption: "LSPR Radio · May 2018" },
] as const;

/** The third group: everything that does not fit the two above. */
export const OTHER_WORK = {
  id: "skills",
  logo: { text: "S", label: "Skills" },
  title: "Skills",
  tagline: "Skills I reach for, day to day.",
} as const;

export const SKILLS = [
  { id: "react", title: "React", caption: "Interface work." },
  { id: "next", title: "Next.js", caption: "Full stack web." },
  { id: "ts", title: "TypeScript", caption: "Types on everything." },
  { id: "node", title: "Node.js", caption: "Services and scripts." },
  { id: "python", title: "Python", caption: "Data and automation." },
  { id: "postgres", title: "Postgres", caption: "The records." },
  { id: "n8n", title: "n8n", caption: "Workflow automation." },
] as const;

/** Experience, the reference's ruled list. */
export const EXPERIENCE = [
  { company: "Klola Indonesia", role: "Software Engineer", dates: "2021 – now" },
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
  { label: "BNSP Multimedia Service certification", dates: "2019", href: null },
  { label: "Dumbways Fullstack JavaScript Specialist", dates: "2021", href: null },
  { label: "Hacktiv8 React and React Native Basic", dates: "2021", href: null },
  { label: "AI For Indonesia, Natural Language Processing", dates: "2025", href: null },
  { label: "Hacktiv8 AI for Web Developer", dates: "2025", href: null },
  { label: "Hacktiv8 AI for Data Scientist", dates: "2025", href: null },
  { label: "Dibimbing Agentic AI", dates: "2025", href: null },
] as const;

export const FOOTER = {
  signature: "Rama Aditya",
  copy: "vexl. 2025–2077",
} as const;
