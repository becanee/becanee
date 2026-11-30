import type { MetadataRoute } from "next";

/**
 * The web app manifest. It is here for the install prompt and for the browser
 * tab on Android, not because a portfolio is meant to be installed.
 *
 * The icons are the sizes cut from `public/logo.jpg` (2048x2048) rather than
 * the source itself: a manifest icon is fetched on every install check, and
 * shipping the 1.7 MB original there is a waste the browser cannot fix by
 * resizing after the download.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rama Aditya, software engineer +6y in Jakarta",
    short_name: "Vexl",
    description:
      "Software engineer in Jakarta with 7+ years of experience. Builds web software in TypeScript, React and Node, and runs small SaaS products.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: "#050505",
    theme_color: "#050505",
    lang: "en",
    dir: "ltr",
    icons: [
      {
        src: "/icon-512.jpg",
        sizes: "512x512",
        type: "image/jpeg",
        purpose: "any",
      },
      {
        src: "/apple-icon-180.jpg",
        sizes: "180x180",
        type: "image/jpeg",
      },
    ],
  };
}
