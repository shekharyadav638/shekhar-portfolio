import { skills, marqueeRows } from "@/data/skills";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Marquee } from "./Marquee";

export function Stack() {
  return (
    <section
      aria-labelledby="stack-title"
      id="stack"
      className="scroll-mt-8 overflow-hidden py-[var(--section)]"
    >
      <div className="wrap">
        <SectionHeader
          id="stack-title"
          index="04"
          label="Stack"
          title={["The", { text: "toolkit", em: true }]}
          aside={<p>Backend first, comfortable across the stack, and at home in the cloud.</p>}
        />
      </div>

      <div className="mb-[clamp(4rem,9vw,8rem)] border-y border-line py-6 sm:py-10">
        <Marquee rows={marqueeRows} />
      </div>

      <div className="wrap">
        <dl className="spec border-t border-line">
          {skills.map((g, i) => (
            <div
              key={g.group}
              data-reveal="up"
              style={{ "--reveal-delay": `${i * 50}ms` } as React.CSSProperties}
              className="spec-row isolate grid gap-3 border-b border-line px-2 py-5 sm:px-4 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <dt className="label flex gap-4 md:col-span-3">
                <span className="tabular text-accent">{String(i + 1).padStart(2, "0")}</span>
                {g.group}
              </dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-1 text-step-1 md:col-span-9">
                {g.items.map((s, si) => (
                  <span key={s} className="inline-flex items-center gap-5">
                    {s}
                    {si < g.items.length - 1 && (
                      <span aria-hidden="true" className="text-line-strong">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
