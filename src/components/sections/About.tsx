import Image from "next/image";
import { about } from "@/data/about";
import { profile } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Counter } from "@/components/ui/Counter";

export function About() {
  return (
    <section aria-labelledby="about-title" id="about" className="scroll-mt-8 py-[var(--section)]">
      <div className="wrap">
        <SectionHeader id="about-title" index="01" label="About" title={about.heading} />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Portrait: duotone by default, a colour "scan" sweeps in on hover */}
          <figure className="lg:col-span-5" data-reveal="clip">
            <div
              className="group relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-lg bg-elev"
              data-cursor="view"
              data-cursor-label="Hi!"
            >
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                fill
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 28rem, 90vw"
                className="object-cover contrast-[1.1] grayscale transition-transform duration-[1200ms] ease-signal group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-accent opacity-35 mix-blend-multiply light:opacity-25" />
              <Image
                src={profile.photo.src}
                alt=""
                aria-hidden="true"
                fill
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 28rem, 90vw"
                className="object-cover transition-[clip-path,transform] duration-[1200ms] ease-signal-io [clip-path:inset(100%_0_0_0)] group-hover:scale-[1.04] group-hover:[clip-path:inset(0_0_0_0)]"
              />
              {/* scanlines */}
              <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_3px,rgb(0_0_0/0.12)_3px_4px)]" />
              <figcaption className="label absolute inset-x-3 bottom-3 flex justify-between !text-white mix-blend-difference">
                <span>{profile.name}</span>
                <span>{profile.location}</span>
              </figcaption>
            </div>
          </figure>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-6 text-step-1 leading-relaxed text-fg/95">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                >
                  {p}
                </p>
              ))}
            </div>

            <dl className="mt-14 grid grid-cols-1 border-t border-line sm:grid-cols-3">
              {about.stats.map((s, i) => (
                <div
                  key={s.label}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
                  className="border-b border-line py-6 sm:border-b-0 sm:pr-6 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-6"
                >
                  <dt className="label mb-3">{s.label}</dt>
                  <dd className="text-step-3 leading-none font-medium tracking-[-0.04em] whitespace-nowrap">
                    <Counter
                      value={s.value}
                      prefix=""
                      suffix={s.suffix}
                      unitClassName="ml-1 align-top text-[0.42em] tracking-normal text-muted"
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
