"use client";

import { useEffect, useMemo, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project, ProjectTag } from "@/data/projects";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { cn } from "@/lib/cn";
import { rememberReturnPoint } from "@/lib/scroll";

type Filter = ProjectTag | "All";

export function WorkTrack({ projects, tags }: { projects: Project[]; tags: ProjectTag[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter, projects],
  );

  // Desktop: pin the section and scroll the track horizontally, skewing cards with scroll velocity.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const distance = () => Math.max(0, el.scrollWidth - el.clientWidth);
      if (distance() < 40) return;
      const cards = el.querySelectorAll<HTMLElement>("[data-skew]");
      const skewTo = gsap.quickTo(cards, "skewX", { duration: 0.5, ease: "power3" });
      gsap.to(el.children, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            skewTo(gsap.utils.clamp(-6, 6, self.getVelocity() / -400));
          },
          onScrubComplete: () => skewTo(0),
        },
      });
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [list]);

  return (
    <div
      ref={pin}
      className="relative pb-[var(--section)] lg:motion-ok:flex lg:motion-ok:min-h-[100svh] lg:motion-ok:flex-col lg:motion-ok:justify-center lg:motion-ok:pb-0"
    >
      <div
        className="wrap mb-8 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects by tag"
      >
        {(["All", ...tags] as Filter[]).map((t) => {
          const count = t === "All" ? projects.length : projects.filter((p) => p.tags.includes(t)).length;
          const on = filter === t;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(t)}
              className={cn(
                "label flex h-9 items-center gap-2 rounded-full border px-4 transition-colors duration-300",
                on
                  ? "border-accent bg-accent !text-accent-ink"
                  : "border-line-strong !text-fg/95 hover:border-fg hover:!text-fg",
              )}
            >
              {t}
              <span className={cn("tabular", !on && "text-muted")}>{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
        <span className="sr-only" aria-live="polite">
          Showing {list.length} project{list.length === 1 ? "" : "s"}
        </span>
      </div>

      <ul
        ref={track}
        key={filter}
        className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 lg:motion-ok:flex lg:motion-ok:max-w-none"
      >
        {list.map((p, i) => (
          <li
            key={p.slug}
            className="card-in lg:motion-ok:w-[clamp(26rem,36vw,38rem)] lg:motion-ok:shrink-0"
            style={{ "--i": i } as React.CSSProperties}
          >
            <div data-skew>
              <ProjectCard project={p} index={projects.indexOf(p)} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const num = String(index + 1).padStart(2, "0");

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (!document.documentElement.classList.contains("motion-ok")) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${px * 7}deg`);
    ref.current.style.setProperty("--rx", `${-py * 7}deg`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <Link
      ref={ref}
      href={`/work/${p.slug}`}
      transitionTypes={["nav-forward"]}
      onClick={rememberReturnPoint}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-cursor="view"
      data-cursor-label="Open"
      className="card-tilt group block rounded-lg outline-offset-4"
    >
      <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
        <div className="card-cover relative aspect-[10/7] overflow-hidden rounded-lg border border-line">
          <ProjectCover
            project={p}
            label={`SIG/${num}`}
            sizes="(min-width: 1024px) 38rem, (min-width: 640px) 50vw, 92vw"
          />
          {p.metric ? (
            <div className="absolute right-3 bottom-3 max-w-[calc(100%-1.5rem)] rounded-full border border-line bg-bg/85 px-3 py-1.5 whitespace-nowrap shadow-sm backdrop-blur">
              <span className="label !text-fg">
                <span className="text-accent">{p.metric.value}</span> {p.metric.label}
              </span>
            </div>
          ) : null}
        </div>
      </ViewTransition>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="label tabular mb-2">
            <span className="text-accent">{num}</span> · {p.context}
          </p>
          <h3 className="text-step-2 leading-tight font-medium tracking-[-0.03em]">
            <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
              <span className="inline-block">{p.title}</span>
            </ViewTransition>
          </h3>
          <p className="mt-2 text-muted">{p.kicker}</p>
        </div>
        <span
          aria-hidden="true"
          className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-[background-color,border-color,transform] duration-500 ease-signal group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
        >
          →
        </span>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
        {p.tags.map((t) => (
          <li key={t} className="label rounded-full border border-line px-2.5 py-1">
            {t}
          </li>
        ))}
      </ul>
    </Link>
  );
}
