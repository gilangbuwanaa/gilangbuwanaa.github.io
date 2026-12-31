"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { SliderControls } from "@/components/ui/slider-controls";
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

  return (
    <div
      role="dialog"
      aria-label={org.fullName}
      className="fixed inset-x-4 top-1/2 z-20 flex h-fit max-h-[calc(100dvh-2rem)] -translate-y-1/2 flex-col justify-center gap-3 overflow-y-auto rounded-xl border border-surface/60 bg-linear-to-b from-fg/25 via-fg/20 to-surface/60 p-4 backdrop-blur-2xl scrollbar-none lg:absolute lg:top-4 lg:bottom-10 lg:h-auto lg:max-h-none lg:translate-y-0 lg:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">{org.name}</h2>
          <p className="mt-1 text-sm">{org.fullName}</p>
        </div>
        <button autoFocus type="button" onClick={onClose} aria-label="Close" className="rounded-full bg-surface p-2">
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
      <SliderControls
        name="photo"
        index={index}
        onChange={setIndex}
        labels={org.photos.map((_, i) => `Photo ${i + 1}`)}
      />
    </div>
  );
}
