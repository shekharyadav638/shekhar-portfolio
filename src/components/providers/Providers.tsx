"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LazyMotion, domAnimation } from "motion/react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { jumpTo, setLenis, takeReturnPoint } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
    }

    // Fonts change layout metrics — re-measure scroll-driven animations once loaded.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);
}

/** Adds `.is-in` to [data-reveal] elements as they enter the viewport. */
function useRevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    scan();

    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

/**
 * Client-side navigation keeps the previous scroll position under Lenis, so set
 * it explicitly: case studies open at the top, and coming back to the home page
 * returns to the card that was clicked (or to the #hash, e.g. "All work").
 */
function useRouteScroll() {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        if (pathname !== "/") {
          jumpTo(0);
          return;
        }
        const saved = takeReturnPoint();
        if (saved !== null) {
          jumpTo(saved);
          return;
        }
        const target = window.location.hash
          ? document.querySelector<HTMLElement>(window.location.hash)
          : null;
        jumpTo(target ? target.getBoundingClientRect().top + window.scrollY : 0);
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);
}

export function Providers({ children }: { children: ReactNode }) {
  useSmoothScroll();
  useRouteScroll();
  useRevealObserver();
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
