import { projects, projectTags } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkTrack } from "./WorkTrack";

export function Work() {
  const tags = projectTags.filter((t) => projects.some((p) => p.tags.includes(t)));
  return (
    <section aria-labelledby="work-title" id="work" className="scroll-mt-8 pt-[var(--section)]">
      <div className="wrap">
        <SectionHeader
          id="work-title"
          index="03"
          label="Selected work"
          title={["Case", { text: "studies", em: true }]}
          aside={
            <p>
              Products and platforms I&apos;ve built. Filter by discipline, then open one for the full story.
            </p>
          }
        />
      </div>
      <WorkTrack projects={projects} tags={tags} />
    </section>
  );
}
