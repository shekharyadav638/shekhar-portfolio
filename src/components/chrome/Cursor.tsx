"use client";

import { useEffect, useRef } from "react";

/**
 * Dot + lagging ring cursor. Mouse-only (disabled on touch/pen).
 * States come from the hovered element:
 *   data-cursor="view" data-cursor-label="View"  → filled ring with label
 *   links/buttons                                 → enlarged ring
 *   inputs                                        → hidden (native caret)
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = root.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    let x = -100,
      y = -100,
      rx = -100,
      ry = -100,
      raf = 0,
      running = false;

    const render = () => {
      const k = reduced ? 1 : 0.2;
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      dot.current!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.current!.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (Math.abs(x - rx) + Math.abs(y - ry) > 0.1) raf = requestAnimationFrame(render);
      else running = false;
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(render);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (el.dataset.visible !== "true") {
        rx = x;
        ry = y;
        el.dataset.visible = "true";
      }
      kick();
    };
    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.(
        "[data-cursor],a,button,summary,label,input,textarea,select,[role='button'],[role='option']",
      );
      let state = "default";
      let text = "";
      if (target) {
        const c = target.getAttribute("data-cursor");
        if (c) {
          state = c;
          text = target.getAttribute("data-cursor-label") ?? "";
        } else if (target.matches("input,textarea,select")) state = "text";
        else state = "link";
      }
      el.dataset.state = state;
      label.current!.textContent = text;
    };
    const onDown = () => (el.dataset.pressed = "true");
    const onUp = () => (el.dataset.pressed = "false");
    const onLeave = () => (el.dataset.visible = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={root} className="cursor" aria-hidden="true" data-state="default">
      <div ref={ring} className="cursor-ring">
        <span>
          <span ref={label} className="cursor-label" />
        </span>
      </div>
      <div ref={dot} className="cursor-dot">
        <span />
      </div>
    </div>
  );
}
