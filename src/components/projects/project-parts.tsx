import Image from "next/image";
import type { Project } from "@/data/projects";

export const tag = "shrink-0 rounded-full bg-fg px-2.5 py-0.5 text-xs text-on-primary uppercase";

export function Cover({ project, className }: { project: Project; className: string }) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-lg bg-linear-to-b from-ink from-45% via-glow-blue via-85% to-surface ${className}`}
    >
      {project.image && <Image src={project.image} alt={`${project.title} screenshot`} fill className="object-cover" />}
    </div>
  );
}
