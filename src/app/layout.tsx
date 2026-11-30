import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toast";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { Borel, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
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

export const metadata: Metadata = {
  title: "Vexl — Software Engineer with 7+ years of experience",
  description:
    "Moving payroll systems forward (professionally). Software engineer in Jakarta, building payroll, HR, and performance software at Klola Indonesia since 2021.",
  applicationName: "Vexl",
  metadataBase: new URL("https://vexl.dev"),
  openGraph: {
    title: "Vexl — Software Engineer with 7+ years of experience",
    description:
      "Software engineer in Jakarta, building payroll, HR, and performance software at Klola Indonesia since 2021.",
    url: "https://vexl.dev",
    siteName: "Vexl",
    locale: "en_US",
    type: "website",
  },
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
