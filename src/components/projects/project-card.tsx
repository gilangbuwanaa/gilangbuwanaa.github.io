import { TiltCard } from "@/components/ui/tilt-card";
import type { Project } from "@/data/projects";
import { Cover, tag } from "./project-parts";

export function ProjectCard({ project, onPreview }: { project: Project; onPreview: (project: Project) => void }) {
  return (
    <div id={project.slug} className="w-72 shrink-0 snap-start scroll-mt-4">
      <TiltCard max={5}>
        <article className="relative flex h-96 flex-col rounded-sm bg-surface p-2.5">
          <Cover project={project} className="h-44" />
          <div className="mt-4 flex items-center justify-between gap-2">
            <h2 className="truncate text-lg font-bold uppercase">{project.title}</h2>
            {project.year && <span className="bg-holo shrink-0 rounded-full px-2.5 text-xs">{project.year}</span>}
          </div>
          <p className="mt-2 line-clamp-3 text-sm uppercase">{project.description}</p>
          <ul className="mt-auto flex gap-1 overflow-hidden pb-1">
            {project.tags?.slice(0, 2).map((t) => (
              <li key={t} className={tag}>
                {t}
              </li>
            ))}
            {(project.tags?.length ?? 0) > 2 && <li className={tag}>+{project.tags!.length - 2}</li>}
          </ul>
          <button
            type="button"
            onClick={() => onPreview(project)}
            aria-label={`Preview ${project.title}`}
            className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-primary"
          />
        </article>
      </TiltCard>
    </div>
  );
}
