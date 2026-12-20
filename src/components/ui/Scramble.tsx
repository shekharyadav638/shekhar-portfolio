"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";

/**
 * Decode/scramble text effect. Best on monospace, uppercase labels.
 * trigger="hover": replays when the closest link/button is hovered or focused.
 * trigger="mount": decodes once when it first appears.
 */
export function Scramble({
  text,
  className,
  trigger = "hover",
  delay = 0,
}: {
  text: string;
  className?: string;
  trigger?: "hover" | "mount";
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let timer = 0;

    const run = () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const duration = Math.min(700, 260 + text.length * 28);
      const frame = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === " " || i / text.length < p) out += ch;
          else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
        if (p < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    if (trigger === "mount") {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(run, delay);
          io.disconnect();
        }
      });
      io.observe(el);
      return () => {
        io.disconnect();
        clearTimeout(timer);
        cancelAnimationFrame(raf);
      };
    }

    const host = (el.closest("a,button") as HTMLElement | null) ?? el;
    host.addEventListener("pointerenter", run);
    host.addEventListener("focus", run);
    return () => {
      host.removeEventListener("pointerenter", run);
      host.removeEventListener("focus", run);
      cancelAnimationFrame(raf);
    };
  }, [text, trigger, delay]);

  return (
    <span className={cn("relative inline-block", className)}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="whitespace-pre">
        {text}
      </span>
    </span>
  );
}
