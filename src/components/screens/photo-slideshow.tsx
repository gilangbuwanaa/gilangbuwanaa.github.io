"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TiltCard } from "@/components/ui/tilt-card";

export function PhotoSlideshow({ photos, label }: { photos: string[]; label: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced =
      document.documentElement.dataset.motion === "reduce" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || photos.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % photos.length), 3500);
    return () => clearInterval(timer);
  }, [photos.length]);

  return (
    <div className="relative aspect-video w-full">
      <div aria-hidden className="absolute inset-0 -rotate-5 rounded-2xl bg-fg" />
      <div aria-hidden className="bg-holo absolute inset-0 rotate-5 rounded-2xl" />
      <TiltCard className="relative">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-on-primary">
          <p className="absolute inset-0 grid place-items-center text-sm text-muted">Photos coming soon</p>
          {photos.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={i === index ? `${label}, photo ${i + 1}` : ""}
              fill
              className={`object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </TiltCard>
    </div>
  );
}
