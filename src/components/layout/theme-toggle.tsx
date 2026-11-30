"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/**
 * The theme switch, cloned from the reference: one 36px circle fixed at the top
 * right, a hairline border over the page, and a moon or sun depending on the
 * mode. It is the page's only control outside the bottom nav.
 *
 * The icon is written after mount, so the server and the first client render
 * agree and the button never flips mid-hydration.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="fixed right-4 top-4 z-[60] flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card/80 text-heading shadow-sm backdrop-blur-md transition-colors duration-200 hover:bg-btn-hover lg:right-6 lg:top-6"
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        {mounted ? (
          isDark ? (
            <Sun width={16} height={16} strokeWidth={2} aria-hidden />
          ) : (
            <Moon width={16} height={16} strokeWidth={2} aria-hidden />
          )
        ) : (
          <span aria-hidden className="h-4 w-4" />
        )}
      </span>
    </button>
  );
}
