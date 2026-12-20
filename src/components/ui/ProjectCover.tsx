import Image from "next/image";
import type { Project } from "@/data/projects";
import { SignalCover } from "./SignalCover";

/** A project's screenshot if it has one, otherwise its generated waveform cover. */
export function ProjectCover({
  project,
  label,
  sizes,
  lines,
  priority,
}: {
  project: Project;
  label: string;
  sizes: string;
  lines?: number;
  priority?: boolean;
}) {
  if (project.image) {
    return (
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes={sizes}
        preload={priority}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        className="object-cover transition-transform duration-[1100ms] ease-signal group-hover:scale-[1.04]"
      />
    );
  }
  return <SignalCover seed={project.seed} label={label} lines={lines} />;
}
