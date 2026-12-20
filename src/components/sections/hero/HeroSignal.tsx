"use client";

import { useEffect, useRef, useState } from "react";
import { makeWaves } from "@/lib/waves";
import { cn } from "@/lib/cn";

/**
 * Lazy-loads the WebGL field after the page is idle so it never competes
 * with first paint. Devices without hardware WebGL get a static waveform.
 */
export function HeroSignal() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"pending" | "webgl" | "static">("pending");

  useEffect(() => {
    const host = canvas.current?.parentElement?.parentElement;
    if (!canvas.current || !host) return;
    let dispose: (() => void) | null = null;
    let cancelled = false;
    const idle =
      window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200) as unknown as number);
    const cancelIdle = window.cancelIdleCallback ?? clearTimeout;
    const handle = idle(async () => {
      const { createSignalField } = await import("./signal-field");
      if (cancelled || !canvas.current) return;
      dispose = await createSignalField(canvas.current, host);
      if (cancelled) return dispose?.();
      setMode(dispose ? "webgl" : "static");
    });
    return () => {
      cancelled = true;
      cancelIdle(handle);
      dispose?.();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute top-[30%] right-[-10%] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
      <canvas
        ref={canvas}
        className={cn(
          "absolute inset-0 size-full transition-opacity duration-[1500ms]",
          mode === "webgl" ? "opacity-100" : "opacity-0",
        )}
      />
      {mode === "static" && <StaticSignal />}
    </div>
  );
}

function StaticSignal() {
  const { paths, signalIndex } = makeWaves({
    seed: 3,
    width: 1600,
    height: 1000,
    lines: 30,
    amplitude: 0.05,
    steps: 64,
  });
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          vectorEffect="non-scaling-stroke"
          stroke={i === signalIndex ? "var(--accent)" : "var(--fg)"}
          strokeOpacity={i === signalIndex ? 1 : 0.14}
          strokeWidth={i === signalIndex ? 1.5 : 1}
        />
      ))}
    </svg>
  );
}
