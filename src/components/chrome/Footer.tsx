import { profile } from "@/data/profile";
import { sections } from "@/data/navigation";
import { LocalTime, Year } from "./Clock";
import { BackToTop } from "./BackToTop";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="wrap grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="label mb-3">Local time</p>
          <p className="text-step-1 font-medium">
            <LocalTime /> <span className="label align-middle">IST · {profile.location}</span>
          </p>
        </div>
        <div>
          <p className="label mb-3">Index</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`/#${s.id}`} className="link-u text-fg/80 hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label mb-3">Elsewhere</p>
          <ul className="space-y-1">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-u text-fg/80 hover:text-fg"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} download className="link-u text-fg/80 hover:text-fg">
                Resume (PDF) ↓
              </a>
            </li>
          </ul>
        </div>
        <div className="flex items-start lg:justify-end">
          <BackToTop />
        </div>
      </div>

      <div className="wrap overflow-hidden" aria-hidden="true">
        <p
          data-reveal
          className="pb-[0.06em] text-[clamp(3rem,13.4vw,15rem)] leading-[0.85] font-semibold tracking-[-0.06em] whitespace-nowrap select-none"
        >
          {Array.from(profile.name).map((ch, i) => (
            <span key={i} className="split-word">
              <span style={{ "--i": i } as React.CSSProperties}>{ch === " " ? "\u00a0" : ch}</span>
            </span>
          ))}
        </p>
      </div>
      <div className="wrap label flex flex-wrap justify-between gap-4 border-t border-line py-5">
        <span>
          © <Year /> {profile.name}
        </span>
        <span>Built with Next.js · Press ⌘K</span>
      </div>
    </footer>
  );
}
