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

  return (
    <div className="mx-auto grid min-w-0 grid-cols-1 max-w-7xl gap-x-16 gap-y-8 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_31rem]">
      <section aria-live="polite" className="order-1 min-w-0 lg:col-start-1 lg:row-start-1">
        <h2 className="text-lg font-bold uppercase">Experience {String(index + 1).padStart(2, "0")}</h2>
        <p className="text-sm text-muted">{item.period}</p>
        <h1 className="mt-3 wrap-break-word text-2xl font-bold uppercase">{item.company}</h1>
        <h3 className="mt-3 font-bold uppercase">{item.role}</h3>
        <p className="mt-1 max-w-xl text-muted">{item.description}</p>
      </section>

      <div className="order-2 min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        <PhotoSlideshow key={item.id} photos={item.photos} label={item.company} />
        <SliderControls
          className="mx-auto mt-4 w-fit"
          name="experience"
          index={index}
          onChange={setIndex}
          labels={experiences.map((e) => e.company)}
        />
      </div>

      <div className="order-3 grid min-w-0 gap-2.5 sm:grid-cols-2 lg:col-start-1 lg:row-start-2">
        {projects
          .filter((p) => item.projects.includes(p.slug))
          .map((p) => (
            <Link
              key={p.slug}
              href={`/projects#${p.slug}`}
              className="flex w-full min-w-0 max-w-full items-center gap-3 overflow-hidden rounded-lg bg-linear-to-b from-ink from-60% to-glow-violet p-4 text-on-glass transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg focus-visible:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none sm:p-5"
            >
              <span className="min-w-0 flex-1 overflow-hidden uppercase">
                <span className="block wrap-break-word font-semibold">{p.title}</span>
                <span className="line-clamp-2 wrap-break-word text-[11px] leading-snug opacity-60">
                  {p.summary ?? p.description}
                </span>
              </span>
              <span className="bg-holo grid size-7 shrink-0 place-items-center rounded-full text-fg">
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </Link>
          ))}
      </div>
    </div>
  );
}
