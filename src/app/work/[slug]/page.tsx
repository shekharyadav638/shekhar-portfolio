import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { SplitWords } from "@/components/ui/SplitWords";
import { Magnetic } from "@/components/ui/Magnetic";

const slide = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, url: `/work/${p.slug}`, type: "article" },
  };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const index = projects.indexOf(p);
  const num = String(index + 1).padStart(2, "0");
  const next = projects[(index + 1) % projects.length];

  return (
    <ViewTransition enter={slide} exit={slide} default="none">
      <article className="pt-[calc(var(--nav-h)+clamp(2rem,6vw,5rem))]">
        <div className="wrap">
          <Link
            href="/#work"
            transitionTypes={["nav-back"]}
            className="label link-u inline-flex items-center gap-2 !text-fg/95 hover:!text-fg"
          >
            ← All work
          </Link>

          <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="label tabular mb-6">
                <span className="text-accent">{num}</span> · {p.context}
              </p>
              <h1 className="text-step-4 leading-[0.95] font-medium tracking-[-0.045em]">
                <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
                  <span className="inline-block">{p.title}</span>
                </ViewTransition>
              </h1>
              <p className="mt-6 max-w-[40ch] text-step-1 text-fg/95">{p.kicker}</p>
            </div>
            {p.metric ? (
              <div className="lg:col-span-4 lg:justify-self-end lg:text-right">
                <p className="text-step-4 leading-none font-medium tracking-[-0.05em] text-accent">
                  {p.metric.value}
                </p>
                <p className="label mt-2">{p.metric.label}</p>
              </div>
            ) : null}
          </header>

          <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
            <div className="relative mt-[clamp(2.5rem,6vw,5rem)] aspect-[16/9] overflow-hidden rounded-lg border border-line sm:aspect-[21/9]">
              <ProjectCover
                project={p}
                label={`SIG/${num}`}
                lines={22}
                sizes="(min-width: 1680px) 1580px, 94vw"
                priority
              />
            </div>
          </ViewTransition>

          <div className="grid gap-16 py-[var(--section)] lg:grid-cols-12 lg:gap-8">
            <aside className="lg:col-span-4">
              <dl className="space-y-8 lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
                <div>
                  <dt className="label mb-2">Context</dt>
                  <dd>{p.context}</dd>
                </div>
                <div>
                  <dt className="label mb-2">Disciplines</dt>
                  <dd>{p.tags.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="label mb-3">Stack</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <li key={s} className="label rounded-full border border-line px-3 py-1.5 !text-fg/95">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                {p.links?.length ? (
                  <div>
                    <dt className="label mb-3">Links</dt>
                    <dd className="flex flex-wrap gap-3">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-sm"
                        >
                          {l.label} ↗
                        </a>
                      ))}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </aside>

            <div className="lg:col-span-7 lg:col-start-6">
              <h2 data-reveal className="text-step-3 leading-[1] font-medium tracking-[-0.04em]">
                <SplitWords segments={["The", { text: "brief", em: true }]} />
              </h2>
              <p data-reveal="up" className="mt-6 text-step-1 leading-relaxed text-fg/95">
                {p.summary}
              </p>
              <p data-reveal="up" className="mt-6 text-step-1 leading-relaxed text-muted">
                {p.overview}
              </p>

              <h2 data-reveal className="mt-20 text-step-3 leading-[1] font-medium tracking-[-0.04em]">
                <SplitWords segments={["What I", { text: "built", em: true }]} />
              </h2>
              <ol className="mt-8 border-t border-line">
                {p.highlights.map((h, i) => (
                  <li
                    key={i}
                    data-reveal="up"
                    style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                    className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6"
                  >
                    <span className="label tabular pt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-step-1 leading-relaxed text-fg/95">{h}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <Link
          href={`/work/${next.slug}`}
          transitionTypes={["nav-forward"]}
          className="group block border-t border-line py-[clamp(4rem,10vw,9rem)]"
          data-cursor="view"
          data-cursor-label="Next"
        >
          <div className="wrap flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="label mb-4">Next case study</p>
              <p className="text-step-4 leading-[0.95] font-medium tracking-[-0.045em] transition-colors duration-500 group-hover:text-accent">
                {next.title}
              </p>
            </div>
            <Magnetic>
              <span className="grid size-16 place-items-center rounded-full border border-line-strong text-xl transition-[background-color,color,transform] duration-500 ease-signal group-hover:-rotate-45 group-hover:bg-accent group-hover:text-accent-ink">
                →
              </span>
            </Magnetic>
          </div>
        </Link>
      </article>
    </ViewTransition>
  );
}
