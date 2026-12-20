/**
 * Motion tokens — JS mirror of the CSS variables in globals.css.
 * Use these everywhere so every animation shares the same feel.
 */
export const ease = {
  /** --ease-out-expo: fast start, soft landing. Default for entrances. */
  out: [0.16, 1, 0.3, 1] as const,
  /** --ease-io: symmetric, for things that move across the screen. */
  inOut: [0.76, 0, 0.24, 1] as const,
};

export const gsapEase = {
  out: "expo.out",
  inOut: "power4.inOut",
};

/** seconds */
export const dur = {
  fast: 0.2,
  base: 0.6,
  slow: 0.9,
};

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
