"use client";

import { useEffect, useRef } from "react";

/**
 * Counts up to `value` when scrolled into view. Server-renders the final value,
 * so it's correct without JS and under reduced motion.
 */
export function Counter({
  value,
  prefix = "",
  suffix = "",
  duration = 1800,
  unitClassName,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  unitClassName?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion-ok")) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already visible — leave as is
    el.textContent = "0";
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const frame = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(2, -10 * p); // expo out
          el.textContent = String(Math.round(value * (p === 1 ? 1 : eased)));
          if (p < 1) raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = String(value);
    };
  }, [value, duration]);

  return (
    <span className="tabular">
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
      <span aria-hidden="true">
        {prefix}
        <span ref={ref}>{value}</span>
        {unitClassName ? <span className={unitClassName}>{suffix}</span> : suffix}
      </span>
    </span>
  );
}
