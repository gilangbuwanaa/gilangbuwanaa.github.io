"use client";
import { useEffect, useRef, useState } from "react";
import { useHorizontalScroll } from "@/hooks/use-horizontal-scroll";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { ProjectDetail } from "./project-detail";

export function ProjectsView() {
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  useHorizontalScroll(track);

  const close = () => dialog.current?.close();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="sr-only">Projects</h1>
      <div
        ref={track}
        tabIndex={0}
        className="scrollbar-holo flex cursor-grab gap-6 overflow-x-auto overscroll-x-contain px-1 py-4 select-none active:cursor-grabbing pointer-coarse:snap-x"
      >
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} onPreview={setSelected} />
        ))}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={selected?.title}
        className="scrollbar-none m-auto w-[min(38rem,100%)] overflow-y-auto bg-transparent p-4 backdrop:bg-overlay backdrop:backdrop-blur-sm"
      >
        {selected && <ProjectDetail key={selected.slug} project={selected} onClose={close} />}
      </dialog>
    </div>
  );
}
