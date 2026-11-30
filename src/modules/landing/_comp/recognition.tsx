"use client";

import { useState } from "react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion";
import { RECOGNITION } from "../content";

/**
 * Recognition, cloned from the reference: a collapsible drawer.
 *
 * The trigger is a real button with `aria-expanded` and `aria-controls`, and
 * the panel opens by animating `grid-template-rows` from 0fr to 1fr, which is
 * the reference's own technique and gives a height transition without measuring
 * the content. The panel stays in the DOM so screen readers can find it, and is
 * hidden from the accessibility tree with `inert` while closed.
 */
export function RecognitionSection() {
  const reduce = useReducedMotionSafe();
  const [open, setOpen] = useState(false);

  return (
    <div id="recognition" className="col-measure scroll-mt-8 pt-10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="recognition-panel"
        className="mb-2 flex items-center gap-2 text-[15px] font-medium text-heading"
      >
        Recognition
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className={[
            "transition-transform duration-200",
            open ? "rotate-180" : "",
          ].join(" ")}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div
        id="recognition-panel"
        inert={!open}
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          transitionDuration: reduce ? "0ms" : undefined,
        }}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col">
            {RECOGNITION.map((item) => (
              <div
                key={`${item.label}-${item.dates}`}
                className="flex items-center justify-between gap-4 border-t border-line py-2 font-[450]"
              >
                <span className="min-w-0 truncate text-[13px] text-heading">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-2 hover:underline"
                    >
                      {item.label}
                    </a>
                  ) : (
                    item.label
                  )}
                </span>
                <span className="whitespace-nowrap text-[12px] text-faint">
                  {item.dates}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
