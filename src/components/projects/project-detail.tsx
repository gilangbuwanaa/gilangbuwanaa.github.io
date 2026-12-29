import { X } from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";
import type { Project } from "@/data/projects";
import { Cover, tag } from "./project-parts";

export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <TiltCard max={4}>
      <article className="relative rounded-sm bg-surface p-3 pb-6 text-fg">
        <Cover project={project} className="aspect-video" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 cursor-pointer rounded-full bg-surface p-2 shadow"
        >
          <X className="size-5" />
        </button>
        <div className="mt-5 flex items-start justify-between gap-3 px-1">
          <h2 className="text-2xl font-bold uppercase">{project.title}</h2>
          {project.year && <span className="bg-holo rounded-full px-2.5 text-xs">{project.year}</span>}
        </div>
        <p className="mt-2 px-1 uppercase">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1 px-1">
          {project.tags?.map((t) => (
            <li key={t} className={tag}>
              {t}
            </li>
          ))}
        </ul>
      </article>
    </TiltCard>
  );
}
