"use client";

import type Lenis from "lenis";

/** Module-level handle to the active Lenis instance (null under reduced motion). */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

/** Smooth-scroll to an element, selector or y offset; falls back to native scrolling. */
export function scrollToTarget(target: string | number | HTMLElement) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  el?.scrollIntoView();
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

const RETURN_KEY = "work:return";

/** Remember where on the home page a case study was opened from. */
export function rememberReturnPoint() {
  try {
    sessionStorage.setItem(RETURN_KEY, String(Math.round(window.scrollY)));
  } catch {}
}

/** The saved home-page position, consumed once. */
export function takeReturnPoint(): number | null {
  try {
    const v = sessionStorage.getItem(RETURN_KEY);
    sessionStorage.removeItem(RETURN_KEY);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

/** Jump instantly (no smooth scroll), keeping Lenis in sync with the window. */
export function jumpTo(y: number) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(y, { immediate: true, force: true });
  } else {
    window.scrollTo(0, y);
  }
}
