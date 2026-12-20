"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { sections } from "@/data/navigation";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ease } from "@/lib/motion";
import { lockScroll, scrollToTarget } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { toggleTheme } from "./theme";

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** ⌘K / Ctrl+K command palette + the Konami-code easter egg. */
export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const listId = useId();

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => {
      if (pathname === "/") scrollToTarget(`#${id}`);
      else router.push(`/#${id}`);
    };
    const notify = (msg: string) => {
      setToast(msg);
      window.setTimeout(() => setToast(null), 2600);
    };
    return [
      ...sections.map((s) => ({
        id: `go-${s.id}`,
        group: "Navigate",
        label: s.label,
        hint: s.index,
        run: go(s.id),
      })),
      ...projects.map((p) => ({
        id: `work-${p.slug}`,
        group: "Work",
        label: p.title,
        hint: p.kicker,
        run: () => router.push(`/work/${p.slug}`, { transitionTypes: ["nav-forward"] }),
      })),
      {
        id: "theme",
        group: "Actions",
        label: "Toggle theme",
        hint: "Light / dark",
        run: () => toggleTheme(),
      },
      {
        id: "copy",
        group: "Actions",
        label: "Copy email",
        hint: profile.email,
        run: () => navigator.clipboard?.writeText(profile.email).then(() => notify("Email copied")),
      },
      {
        id: "resume",
        group: "Actions",
        label: "Download resume",
        hint: "PDF",
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resume;
          a.download = "";
          a.click();
        },
      },
      ...profile.socials.map((s) => ({
        id: `social-${s.label}`,
        group: "Elsewhere",
        label: s.label,
        hint: s.handle,
        run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
      })),
    ];
  }, [pathname, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.group} ${i.label} ${i.hint ?? ""}`.toLowerCase().includes(q));
  }, [items, query]);

  const close = () => setOpen(false);
  const openPalette = () => {
    restoreFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActive(0);
    setOpen(true);
  };

  // Global shortcuts
  useEffect(() => {
    let seq: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else openPalette();
        return;
      }
      seq = [...seq, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) {
        seq = [];
        window.dispatchEvent(new Event("signal:boost"));
        setToast("Knight mode — signal boosted ♞");
        window.setTimeout(() => setToast(null), 3200);
      }
    };
    const onOpen = () => openPalette();
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const t = window.setTimeout(() => input.current?.focus(), 30);
    return () => {
      clearTimeout(t);
      lockScroll(false);
      restoreFocus.current?.focus?.();
    };
  }, [open]);

  const runItem = (item: Item | undefined) => {
    if (!item) return;
    close();
    window.setTimeout(item.run, 60);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runItem(filtered[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {open && (
          <m.div
            className="fixed inset-0 z-[180] flex items-start justify-center px-4 pt-[14vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-bg/70 backdrop-blur-sm" onClick={close} aria-hidden="true" />
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="relative w-full max-w-xl overflow-hidden rounded-lg border border-line-strong bg-elev shadow-[var(--shadow-lg)]"
              initial={{ y: 16, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 8, scale: 0.98 }}
              transition={{ duration: 0.45, ease: ease.out }}
            >
              <div className="flex items-center gap-3 border-b border-line px-5">
                <span className="label text-accent">›</span>
                <input
                  ref={input}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder="Type a command or search…"
                  className="palette-input h-14 flex-1 bg-transparent text-fg outline-none placeholder:text-muted"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
                  aria-label="Search commands"
                />
                <kbd className="label rounded border border-line px-1.5 py-0.5">Esc</kbd>
              </div>
              <ul
                id={listId}
                role="listbox"
                className="max-h-[52vh] overflow-y-auto overscroll-contain p-2"
                data-lenis-prevent
              >
                {filtered.length === 0 && (
                  <li className="px-3 py-6 text-center text-muted">No signal. Try another word.</li>
                )}
                {filtered.map((item, i) => {
                  const header = item.group !== lastGroup ? item.group : null;
                  lastGroup = item.group;
                  return (
                    <li key={item.id} role="presentation">
                      {header && <div className="label px-3 pt-3 pb-1.5">{header}</div>}
                      <div
                        id={`cmd-${item.id}`}
                        role="option"
                        aria-selected={i === active}
                        onMouseMove={() => setActive(i)}
                        onClick={() => runItem(item)}
                        className={cn(
                          "flex cursor-pointer items-center justify-between gap-4 rounded-md px-3 py-2.5 transition-colors",
                          i === active ? "bg-fg/[0.07] text-fg" : "text-fg/95",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "h-3 w-px bg-accent transition-transform",
                              i === active ? "scale-y-100" : "scale-y-0",
                            )}
                          />
                          {item.label}
                        </span>
                        {item.hint && (
                          <span className="label truncate !tracking-normal !normal-case">{item.hint}</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="label flex items-center justify-between border-t border-line px-5 py-3">
                <span>↑↓ to move · ↵ to run</span>
                <span className="hidden sm:inline">Try the Konami code</span>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <m.div
            role="status"
            className="label fixed bottom-6 left-1/2 z-[190] -translate-x-1/2 rounded-full border border-line-strong bg-elev px-5 py-3 !text-fg shadow-[var(--shadow-lg)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.5, ease: ease.out }}
          >
            {toast}
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
