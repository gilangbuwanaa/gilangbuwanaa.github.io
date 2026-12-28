"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Organization } from "@/data/education";
import { TiltCard } from "@/components/ui/tilt-card";

export function OrganizationModal({ org, onClose }: { org: Organization; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const total = org.photos.length;
  const move = (step: number) => setIndex((i) => (i + step + total) % total);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIndex((i) => (i + total - 1) % total);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, total]);

  useEffect(() => {
    for (const step of [1, total - 1]) {
      new window.Image().src = org.photos[(index + step) % total];
    }
  }, [index, total, org.photos]);

  const arrow = "grid size-10 place-items-center rounded-full border-2 border-fg hover:bg-fg hover:text-bg";

  return (
    <div
      role="dialog"
      aria-label={org.fullName}
      className="fixed inset-4 z-20 flex flex-col justify-center gap-3 overflow-y-auto rounded-xl border border-on-primary/60 bg-linear-to-b from-fg/25 via-fg/20 to-on-primary/60 p-4 backdrop-blur-2xl lg:absolute lg:inset-x-0 lg:top-4 lg:bottom-10 lg:p-6 scrollbar-none"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">{org.name}</h2>
          <p className="mt-1 text-sm">{org.fullName}</p>
        </div>
        <button autoFocus type="button" onClick={onClose} aria-label="Close" className="rounded-full bg-on-primary p-2">
          <X className="size-5" />
        </button>
      </div>
      <TiltCard className="shrink-0">
        <div className="relative aspect-video w-full overflow-hidden rounded-md">
          <Image
            src={org.photos[index]}
            alt={`${org.name} photo ${index + 1} of ${total}`}
            fill
            className="object-cover"
          />
        </div>
      </TiltCard>
      <div className="flex items-center justify-center gap-4 rounded-xl bg-on-primary p-2">
        <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={arrow}>
          <ArrowLeft className="size-5" />
        </button>
        {org.photos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Photo ${i + 1}`}
            aria-current={i === index}
            className={`rounded-full bg-fg ${i === index ? "size-4" : "size-2.5 opacity-80"}`}
          />
        ))}
        <button type="button" onClick={() => move(1)} aria-label="Next photo" className={arrow}>
          <ArrowRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
