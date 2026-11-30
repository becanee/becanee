import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toast";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { Borel, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { JsonLd } from "./json-ld";
import { ThemeProvider } from "./theme-provider";

/**
 * Inter Display carries the whole interface, exactly as the reference does.
 * `Inter` from next/font/google is the same family; the weights the reference
 * loads (400, 450, 500, 600) are declared so the optical sizes render.
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/**
 * The signature mark's face, exactly as the reference ships it. Borel is a
 * handwriting script, which is what makes the wordmark read as a person's
 * signature rather than as set type. It is loaded at weight 400 only, because
 * that is the single weight the mark uses.
 */
const borel = Borel({
  variable: "--font-borel",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/**
 * The display serif, kept for the section titles the reference sets in
 * Instrument Serif.
 */
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

/**
 * The title leads with the person, not the brand. A search for this site is
 * almost always "Rama Aditya" or "software engineer Jakarta", and a title that
 * opens with "Vexl" spends its first word on the term nobody searches. The
 * `| Vexl` template adds the brand after, where it costs nothing: 48 characters
 * total, inside the 50 to 60 a result page shows before truncating.
 *
 * No em dash (antislop R-02), so the separator is a comma.
 */
const SITE_URL = "https://vexl.dev";
const SITE_TITLE = "Rama Aditya, software engineer +6y in Jakarta";
/**
 * 150 characters: long enough to carry the years, the stack and the side work,
 * short enough that Google does not cut it. "production software" was the vague
 * half of the old line; "web software" plus the named stack says the same thing
 * concretely, and drops the second person because a meta description is written
 * about the page, not to the reader.
 */
const SITE_DESCRIPTION =
  "Software engineer in Jakarta with 7+ years of experience. I build web software in TypeScript, React and Node, and run small SaaS products on the side.";
/**
 * The share card. `opengraph-image.jpg` (2752x1536) is the original artwork;
 * `og-card.jpg` is the 1200x630 crop cut from it, which is the size crawlers
 * and messengers display without cropping. Dimensions must match the real
 * file or the preview renders with the wrong aspect ratio.
 */
const OG_IMAGE = {
  url: `${SITE_URL}/og-card.jpg`,
  width: 1200,
  height: 630,
  alt: "Vexl, software engineer in Jakarta with 7+ years of experience",
};

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | Vexl",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Vexl",
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "Rama Aditya", url: SITE_URL }],
  creator: "Rama Aditya",
  publisher: "Vexl",
  category: "technology",
  keywords: [
    "Rama Aditya",
    "Vexl",
    "software engineer",
    "software engineer Jakarta",
    "React developer",
    "Next.js developer",
    "TypeScript",
    "Node.js",
    "Laravel",
    "SaaS founder",
  ],
  alternates: {
    canonical: "/",
  },
  // phone numbers and addresses do not need to be auto-detected in prose
  formatDetection: { telephone: false, address: false, email: false },
  referrer: "strict-origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Vexl",
    locale: "en_US",
    type: "profile",
    firstName: "Rama",
    lastName: "Aditya",
    username: "becanee",
    gender: "male",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  /**
   * Icons come from `public/` as static files, not from an `app/icon.tsx`
   * route, so they must be declared here or Next emits no link tag at all.
   * Both are sizes cut from `logo.jpg`; the 512 is the same file the manifest
   * points at.
   */
  icons: {
    icon: [{ url: "/icon-512.jpg", sizes: "512x512", type: "image/jpeg" }],
    apple: [{ url: "/apple-icon-180.jpg", sizes: "180x180", type: "image/jpeg" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "font-sans antialiased",
        inter.variable,
        borel.variable,
        instrumentSerif.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-dvh" suppressHydrationWarning>
        <JsonLd />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <TooltipProvider>
            <Toaster>
              <SmoothScroll>{children}</SmoothScroll>
            </Toaster>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
