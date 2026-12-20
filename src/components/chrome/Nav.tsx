"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { sections } from "@/data/navigation";
import { profile } from "@/data/profile";
import { ease } from "@/lib/motion";
import { lockScroll } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { Scramble } from "@/components/ui/Scramble";
import { Magnetic } from "@/components/ui/Magnetic";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const current = onHome ? active : null;
  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (Math.abs(y - last) < 6) return;
        setHidden(y > last && y > 160);
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (!onHome) return;
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [onHome]);

  // Mobile menu: lock scroll, close on Escape, restore focus.
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const button = menuButton.current;
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-[110] pt-3 transition-[translate] duration-700 ease-signal sm:pt-4",
          hidden && !open && "-translate-y-[130%]",
        )}
      >
        <div
          className={cn(
            "site-pill mx-auto flex h-14 w-[calc(100%-1.5rem)] items-center justify-between gap-4 rounded-full border pr-2 pl-5 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-500 ease-signal sm:w-[calc(100%-2.5rem)] xl:w-[80%]",
            scrolled || open
              ? "border-line-strong bg-bg/80 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.45)] light:shadow-[0_10px_40px_-16px_rgb(20_19_17/0.25)]"
              : "border-line bg-bg/40",
          )}
        >
          <Link
            href="/"
            transitionTypes={onHome ? undefined : ["nav-back"]}
            className="group flex shrink-0 items-center gap-3"
            aria-label={`${profile.name} — home`}
          >
            <SignalMark />
            <span className="label !text-fg">
              <Scramble text={profile.name} />
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={href(s.id)}
                    aria-current={current === s.id ? "location" : undefined}
                    className={cn(
                      "label block rounded-full px-3.5 py-2 transition-colors duration-300",
                      current === s.id ? "bg-fg !text-bg" : "!text-fg/95 hover:bg-fg/[0.08] hover:!text-fg",
                    )}
                  >
                    <Scramble text={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("palette:open"))}
              className="label hidden h-10 items-center gap-2 rounded-full border border-line-strong px-3 transition-colors hover:border-fg sm:flex"
              aria-label="⌘K — open command palette"
            >
              <kbd className="font-mono">⌘K</kbd>
            </button>
            <ThemeToggle />
            <span className="hidden sm:block">
              <Magnetic>
                <a href={profile.resume} download className="btn btn-solid btn-sm">
                  Resume
                  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M12 3v14m0 0l-6-6m6 6l6-6M4 21h16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </a>
              </Magnetic>
            </span>
            <button
              ref={menuButton}
              type="button"
              className="relative grid size-10 place-items-center rounded-full border border-line-strong lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span
                className={cn(
                  "absolute h-px w-4 bg-fg transition-transform duration-500 ease-signal",
                  open ? "rotate-45" : "-translate-y-[3px]",
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-4 bg-fg transition-transform duration-500 ease-signal",
                  open ? "-rotate-45" : "translate-y-[3px]",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[105] flex flex-col bg-bg pt-[var(--nav-h)] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: ease.inOut }}
          >
            <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center">
              <ul className="space-y-1">
                {sections.map((s, i) => (
                  <li key={s.id} className="overflow-hidden">
                    <m.a
                      href={href(s.id)}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-1 text-[clamp(2.6rem,12vw,4.5rem)] leading-[1.05] font-medium tracking-[-0.04em]"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.8, ease: ease.out, delay: 0.25 + i * 0.05 }}
                      autoFocus={i === 0}
                    >
                      <span className="label tabular text-accent">{s.index}</span>
                      {s.label}
                    </m.a>
                  </li>
                ))}
              </ul>
            </nav>
            <m.div
              className="wrap flex items-center justify-between gap-4 border-t border-line py-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
              exit={{ opacity: 0 }}
            >
              <a href={`mailto:${profile.email}`} className="label link-u truncate !text-fg">
                {profile.email}
              </a>
              <a href={profile.resume} download className="btn btn-solid btn-sm">
                Resume
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Small animated waveform used as the logo mark. */
function SignalMark() {
  return (
    <svg width="28" height="16" viewBox="0 0 28 16" aria-hidden="true" className="text-accent">
      <path
        d="M1 8h4l2-5 3 10 3-12 3 14 3-10 2 5h6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
        pathLength={1}
        className="transition-[stroke-dashoffset] duration-1000 ease-signal-io [stroke-dasharray:1] group-hover:[stroke-dashoffset:2]"
      />
    </svg>
  );
}
