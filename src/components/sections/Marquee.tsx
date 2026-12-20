"use client";

import { useEffect, useRef } from "react";
import { m, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";

/**
 * Infinite marquee rows. Scroll velocity speeds them up and skews them.
 * The loop itself is a CSS animation (compositor-only); JS only nudges playbackRate.
 */
export function Marquee({ rows }: { rows: string[][] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 40, stiffness: 300 });
  const skew = useTransform(smooth, [-2500, 0, 2500], [7, 0, -7], { clamp: true });

  useEffect(() => {
    if (reduce) return;
    return smooth.on("change", (v) => {
      const rate = 1 + Math.min(Math.abs(v) / 450, 5);
      ref.current?.querySelectorAll<HTMLElement>(".marquee-track").forEach((t) => {
        t.getAnimations().forEach((a) => (a.playbackRate = rate));
      });
    });
  }, [reduce, smooth]);

  return (
    <m.div
      ref={ref}
      style={reduce ? undefined : { skewX: skew }}
      className="space-y-2 sm:space-y-4"
      aria-hidden="true"
    >
      {rows.map((row, r) => (
        <div key={r} className="flex overflow-hidden whitespace-nowrap">
          <div
            className="marquee-track flex shrink-0"
            data-dir={r % 2 ? "rev" : undefined}
            style={{ "--marquee-dur": `${46 + r * 8}s` } as React.CSSProperties}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {row.map((item) => (
                  <span key={item} className="flex items-center">
                    <span
                      className={
                        r % 2
                          ? "font-serif text-[clamp(2.6rem,8vw,7rem)] leading-[1.1] text-fg/90 italic"
                          : "text-[clamp(2.6rem,8vw,7rem)] leading-[1.1] font-medium tracking-[-0.05em]"
                      }
                    >
                      {item}
                    </span>
                    <span className="mx-[clamp(1rem,3vw,2.5rem)] text-[clamp(1.2rem,3vw,2.2rem)] text-accent">
                      ∿
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </m.div>
  );
}
