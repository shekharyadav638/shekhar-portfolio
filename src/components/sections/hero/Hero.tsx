import { profile } from "@/data/profile";
import { Magnetic } from "@/components/ui/Magnetic";
import { Scramble } from "@/components/ui/Scramble";
import { HeroSignal } from "./HeroSignal";

function Chars({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="split-word" aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span key={i} className="hero-char inline-block" style={{ "--i": i + offset } as React.CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[var(--nav-h)] outline-none"
    >
      <HeroSignal />

      {/* top meta row */}
      <div className="wrap relative mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <p className="label hero-in" style={{ "--d": "0ms" } as React.CSSProperties}>
          <span className="text-accent">●</span> <Scramble text={profile.title} trigger="mount" delay={0} />
        </p>
        <p
          className="label hero-in hidden text-right lg:block lg:text-left"
          style={{ "--d": "80ms" } as React.CSSProperties}
        >
          {profile.coordinates}
        </p>
        <p className="label hero-in hidden lg:block" style={{ "--d": "160ms" } as React.CSSProperties}>
          {profile.location}
        </p>
        <p className="label hero-in text-right" style={{ "--d": "240ms" } as React.CSSProperties}>
          Now — {profile.company}
        </p>
      </div>

      <div className="wrap relative mt-auto pb-8 sm:pb-12">
        <div className="relative">
          <p
            className="hero-in mt-8 mb-[clamp(1.5rem,4vw,3rem)] max-w-[34ch] text-step-1 leading-snug text-balance text-fg/90 min-[1280px]:absolute min-[1280px]:top-[0.4em] min-[1280px]:right-0 min-[1280px]:mt-0 min-[1280px]:mb-0 min-[1280px]:max-w-[18ch] min-[1440px]:max-w-[21ch]"
            style={{ "--d": "500ms" } as React.CSSProperties}
          >
            I build the backends products{" "}
            <em className="font-serif text-[1.15em] whitespace-nowrap text-accent">run on</em> —{" "}
            <span className="whitespace-nowrap">multi-tenant</span> APIs, AI text and voice chat, and AWS
            infrastructure that scales and costs less.
          </p>

          <h1
            id="hero-title"
            className="text-hero leading-[0.82] font-semibold tracking-[-0.065em] select-none"
          >
            <span className="sr-only">
              {profile.name} — {profile.title}
            </span>
            <span className="block">
              <Chars text={profile.firstName} />
            </span>
            <span className="block lg:pl-[0.9em]">
              <Chars text={profile.lastName} offset={profile.firstName.length} />
              <span
                aria-hidden="true"
                className="hero-in ml-[0.08em] inline-block font-serif text-[0.5em] font-normal tracking-normal text-accent italic"
                style={{ "--d": "700ms" } as React.CSSProperties}
              >
                ∿
              </span>
            </span>
          </h1>
        </div>

        <div
          className="hero-in mt-[clamp(1.5rem,4vw,2.75rem)] flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6"
          style={{ "--d": "800ms" } as React.CSSProperties}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#work" className="btn btn-solid">
                See the work
                <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v17m0 0l-7-7m7 7l7-7" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.resume} download className="btn btn-ghost">
                Download resume
              </a>
            </Magnetic>
          </div>
          <a href="#about" className="label flex items-center gap-3 !text-fg/95 hover:!text-fg">
            <span className="relative block h-10 w-px overflow-hidden bg-line">
              <span className="scroll-cue-line absolute inset-0 bg-accent" />
            </span>
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}
