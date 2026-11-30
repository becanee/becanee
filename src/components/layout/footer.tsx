"use client";

import { FOOTER } from "@/modules/landing/content";

/**
 * The footer line, cloned from the reference: the only thing under the last
 * drawer is a single small muted line inside the measure. There is no second
 * navigation and no repeated contact block, because the cover already carries
 * both.
 */
export function FooterSection() {
  return (
    <div className="col-measure pb-28 pt-10">
      <div className="text-[12px] text-faint">
        <span>{FOOTER.copy}</span>
      </div>
    </div>
  );
}
