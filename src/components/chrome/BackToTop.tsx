"use client";

import { scrollToTarget } from "@/lib/scroll";
import { Magnetic } from "@/components/ui/Magnetic";

export function BackToTop() {
  return (
    <Magnetic>
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          scrollToTarget(0);
          document.getElementById("top")?.focus({ preventScroll: true });
        }}
        className="btn btn-ghost btn-sm"
      >
        Back to top
        <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21V4m0 0l-7 7m7-7l7 7" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </a>
    </Magnetic>
  );
}
