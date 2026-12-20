import { experience } from "@/data/experience";
import { rich } from "@/lib/rich";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TimelineDriver } from "./TimelineDriver";

export function Experience() {
  return (
    <section aria-labelledby="experience-title" id="experience" className="scroll-mt-8 py-[var(--section)]">
      <div className="wrap">
        <SectionHeader
          id="experience-title"
          index="02"
          label="Experience"
          title={["Where the", { text: "systems", em: true }, "get built."]}
          aside={
            <p>
              One role, a lot of ground: architecture, infrastructure, AI and the integrations in between.
            </p>
          }
        />

        {experience.map((job) => (
          <article key={job.company} className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <header className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
                <p className="label tabular mb-4">
                  {job.start} — <span className="text-accent">{job.end}</span>
                </p>
                <h3 className="text-step-3 leading-[1] font-medium tracking-[-0.04em]">{job.company}</h3>
                <p className="mt-3 text-step-1 text-muted">
                  {job.role} · {job.location}
                </p>
                <ul className="mt-8 flex flex-wrap gap-2" aria-label="Stack">
                  {job.stack.map((s) => (
                    <li key={s} className="label rounded-full border border-line px-3 py-1.5 !text-fg/95">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </header>

            <TimelineDriver className="relative lg:col-span-7 lg:col-start-6">
              {/* rail + drawn progress line */}
              <div aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line">
                <div data-tl-line className="absolute inset-0 origin-top bg-accent" />
              </div>
              <ol className="space-y-10">
                {job.highlights.map((h, i) => (
                  <li key={i} data-tl-node className="tl-node relative pl-10">
                    <span
                      aria-hidden="true"
                      className="tl-dot absolute top-[0.45rem] left-0 size-[15px] rounded-full border border-line-strong bg-bg"
                    />
                    <div className="tl-body" data-reveal="up">
                      <p className="label tabular mb-2">
                        <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> / {h.tag}
                      </p>
                      <p className="text-step-0 leading-relaxed text-muted sm:text-step-1 sm:leading-relaxed">
                        {rich(h.text)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </TimelineDriver>
          </article>
        ))}
      </div>
    </section>
  );
}
