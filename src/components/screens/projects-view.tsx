"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";
import { projects } from "@/data/projects";

type Project = (typeof projects)[number];

const tag = "shrink-0 rounded-full bg-fg px-2.5 py-0.5 text-xs text-on-primary uppercase";

function Cover({ project, className }: { project: Project; className: string }) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-lg bg-linear-to-b from-fg from-45% via-glow-blue via-85% to-on-primary ${className}`}
    >
      {project.image && <Image src={project.image} alt={`${project.title} screenshot`} fill className="object-cover" />}
    </div>
  );
}

export function ProjectsView() {
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  const close = () => dialog.current?.close();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="sr-only">Projects</h1>
      <div className="scrollbar-holo flex snap-x gap-6 overflow-x-auto px-1 py-4">
        {projects.map((p) => (
          <div key={p.slug} id={p.slug} className="w-72 shrink-0 snap-start scroll-mt-4">
            <TiltCard max={5}>
              <article className="relative flex h-96 flex-col rounded-2xl bg-on-primary p-2.5">
                <Cover project={p} className="h-44" />
                <div className="mt-4 flex items-center justify-between gap-2">
                  <h2 className="truncate text-lg font-bold uppercase">{p.title}</h2>
                  {p.year && <span className="bg-holo shrink-0 rounded-full px-2.5 text-xs">{p.year}</span>}
                </div>
                <p className="mt-2 line-clamp-3 text-sm uppercase">{p.description}</p>
                <ul className="mt-auto flex gap-1 overflow-hidden pb-1">
                  {p.tags?.slice(0, 2).map((t) => (
                    <li key={t} className={tag}>
                      {t}
                    </li>
                  ))}
                  {(p.tags?.length ?? 0) > 2 && <li className={tag}>+{p.tags!.length - 2}</li>}
                </ul>
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  aria-label={`Preview ${p.title}`}
                  className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-primary"
                />
              </article>
            </TiltCard>
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={selected?.title}
        className="scrollbar-none m-auto w-[min(38rem,100%)] overflow-y-auto bg-transparent p-4 backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <TiltCard key={selected.slug} max={4}>
            <article className="relative rounded-2xl bg-on-primary p-3 pb-6 text-fg">
              <Cover project={selected} className="aspect-video" />
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute top-5 right-5 cursor-pointer rounded-full bg-on-primary p-2 shadow"
              >
                <X className="size-5" />
              </button>
              <div className="mt-5 flex items-start justify-between gap-3 px-1">
                <h2 className="text-2xl font-bold uppercase">{selected.title}</h2>
                {selected.year && <span className="bg-holo rounded-full px-2.5 text-xs">{selected.year}</span>}
              </div>
              <p className="mt-2 px-1 uppercase">{selected.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1 px-1">
                {selected.tags?.map((t) => (
                  <li key={t} className={tag}>
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </TiltCard>
        )}
      </dialog>
    </div>
  );
}
