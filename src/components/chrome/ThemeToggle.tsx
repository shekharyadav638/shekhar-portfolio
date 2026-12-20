"use client";

import { toggleTheme } from "./theme";

export function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="group relative grid size-10 place-items-center rounded-full border border-line-strong transition-colors duration-300 hover:border-fg"
    >
      {/* Sun/moon morph — both rendered, CSS picks one, so no hydration mismatch */}
      <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
        <mask id="moon-mask">
          <rect width="24" height="24" fill="white" />
          <circle
            className="origin-center transition-transform duration-700 ease-signal light:translate-x-6 light:-translate-y-6"
            cx="17"
            cy="7"
            r="6"
            fill="black"
          />
        </mask>
        <circle
          className="origin-center transition-transform duration-700 ease-signal light:scale-[0.55]"
          cx="12"
          cy="12"
          r="8"
          fill="currentColor"
          mask="url(#moon-mask)"
        />
        <g
          className="origin-center scale-0 opacity-0 transition-[transform,opacity] duration-700 ease-signal light:scale-100 light:rotate-90 light:opacity-100"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
        </g>
      </svg>
    </button>
  );
}
