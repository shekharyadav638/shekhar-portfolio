import { achievements, education, certifications } from "@/data/record";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Counter } from "@/components/ui/Counter";

export function Record() {
  return (
    <section aria-labelledby="record-title" id="record" className="scroll-mt-8 py-[var(--section)]">
      <div className="wrap">
        <SectionHeader
          id="record-title"
          index="05"
          label="Record"
          title={["Fundamentals,", { text: "on record", em: true }]}
        />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h3 className="label mb-6">Achievements</h3>
            <ul className="border-t border-line">
              {achievements.map((a, i) => (
                <li
                  key={a.label}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                  className="grid grid-cols-[1fr_auto] items-end gap-6 border-b border-line py-7"
                >
                  <div>
                    <p className="text-step-1 font-medium">{a.label}</p>
                    <p className="mt-1 text-muted">{a.detail}</p>
                  </div>
                  <p className="text-step-4 leading-[0.85] font-medium tracking-[-0.05em]">
                    <Counter
                      value={a.value}
                      prefix={"prefix" in a ? a.prefix : ""}
                      suffix={"suffix" in a ? a.suffix : ""}
                    />
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="label mb-6">Education</h3>
            {education.map((e) => (
              <article
                key={e.institution}
                data-reveal="up"
                className="relative overflow-hidden rounded-lg border border-line bg-elev p-6 sm:p-8"
              >
                <p className="label tabular">{e.period}</p>
                <h4 className="mt-6 text-step-2 leading-tight font-medium tracking-[-0.03em]">
                  {e.institution}
                </h4>
                <p className="mt-2 text-fg/85">{e.degree}</p>
                <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
                  <span className="label">{e.location}</span>
                  <span className="label !text-accent">{e.score}</span>
                </div>
              </article>
            ))}

            {certifications.length > 0 && (
              <>
                <h3 className="label mt-12 mb-6">Certifications</h3>
                <ul className="border-t border-line">
                  {certifications.map((c) => (
                    <li key={c.title} className="flex justify-between gap-4 border-b border-line py-4">
                      <span>
                        {c.title} <span className="text-muted">· {c.issuer}</span>
                      </span>
                      <span className="label tabular">{c.date}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
