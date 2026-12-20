import { Fragment } from "react";
import { cn } from "@/lib/cn";

export type Segment = string | { text: string; em?: boolean };

/**
 * Splits text into words wrapped for a masked line/word reveal.
 * Pair with `data-reveal` on this or a parent element. Screen readers get
 * the plain sentence via the visually-hidden copy.
 */
export function SplitWords({
  segments,
  className,
  startIndex = 0,
}: {
  segments: readonly Segment[];
  className?: string;
  startIndex?: number;
}) {
  let i = startIndex;
  const plain = segments.map((s) => (typeof s === "string" ? s : s.text)).join(" ");
  return (
    <span className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {segments.map((seg, si) => {
          const text = typeof seg === "string" ? seg : seg.text;
          const em = typeof seg !== "string" && seg.em;
          const words = text.split(" ").filter(Boolean);
          return (
            <Fragment key={si}>
              {words.map((w, wi) => (
                <Fragment key={wi}>
                  <span className="split-word">
                    <span
                      style={{ "--i": i++ } as React.CSSProperties}
                      className={cn(em && "font-serif font-normal tracking-normal text-accent italic")}
                    >
                      {w}
                    </span>
                  </span>{" "}
                </Fragment>
              ))}
            </Fragment>
          );
        })}
      </span>
    </span>
  );
}
