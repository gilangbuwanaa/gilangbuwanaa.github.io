"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SliderControls } from "@/components/ui/slider-controls";
import { experiences } from "@/data/experiences";
import { projects } from "@/data/projects";
import { PhotoSlideshow } from "./photo-slideshow";

export function ExperiencesView() {
  const [index, setIndex] = useState(0);
  const item = experiences[index];
  const total = experiences.length;

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_31rem] lg:gap-16">
      <section aria-live="polite">
        <h2 className="text-lg font-bold uppercase">Experience {String(index + 1).padStart(2, "0")}</h2>
        <p className="text-sm text-muted">{item.period}</p>
        <h1 className="mt-3 text-2xl font-bold uppercase">{item.company}</h1>
        <h3 className="mt-3 font-bold uppercase">{item.role}</h3>
        <p className="mt-1 max-w-xl text-muted">{item.description}</p>

        <div className="mt-10 grid gap-2.5 sm:grid-cols-2">
          {projects
            .filter((p) => item.projects.includes(p.slug))
            .map((p) => (
              <Link
                key={p.slug}
                href={`/projects#${p.slug}`}
                className="flex items-center gap-3 rounded-lg bg-linear-to-b from-ink from-60% to-glow-violet p-5 text-on-glass transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg focus-visible:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none"
              >
                <span className="min-w-0 flex-1 uppercase">
                  <span className="block font-semibold">{p.title}</span>
                  <span className="block truncate text-[11px] opacity-60">{p.summary ?? p.description}</span>
                </span>
                <span className="bg-holo grid size-7 shrink-0 place-items-center rounded-full text-fg">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
            ))}
        </div>
      </section>

      <div className="px-2">
        <PhotoSlideshow key={item.id} photos={item.photos} label={item.company} />
        <SliderControls
          className="mx-auto mt-10 w-fit"
          name="experience"
          index={index}
          onChange={setIndex}
          labels={experiences.map((e) => e.company)}
        />
      </div>
    </div>
  );
}
