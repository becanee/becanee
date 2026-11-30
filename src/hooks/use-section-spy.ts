"use client";

import { useEffect, useState } from "react";

type Options = {
  ids: string[];
  /** Activation line, in px from the viewport top (the fixed header height). */
  offset?: number;
};

/**
 * Tracks which section is currently in view, the topmost one winning.
 *
 * Replaces Kumo's table-of-contents hook. Ids that are not in the DOM are
 * ignored, so a shared navbar can call this on any route: on pages without
 * the sections it simply resolves to `null`.
 */
export function useSectionSpy({ ids, offset = 0 }: Options) {
  const key = ids.join("\u0000");
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      setActiveId(null);
      return;
    }

    const inView = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) inView.add(id);
          else inView.delete(id);
        }
        // Keep document order, so the first section still on screen wins.
        const current = ids.find((id) => inView.has(id));
        setActiveId(current ?? null);
      },
      {
        // The header sits above the page, so the top strip is not "content".
        rootMargin: `-${offset}px 0px -45% 0px`,
        threshold: 0,
      },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
    // `key` covers ids; offset is stable per call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, offset]);

  return activeId;
}
