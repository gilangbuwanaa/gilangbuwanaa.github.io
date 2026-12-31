"use client";
import Image from "next/image";
import { useState } from "react";
import { certificates } from "@/data/certificates";
import { TiltCard } from "@/components/ui/tilt-card";

function CertificateCard({ title, image, pdf }: (typeof certificates)[number]) {
  const [missing, setMissing] = useState(false);
  return (
    <TiltCard className="grid aspect-square min-h-0 sm:aspect-auto">
      <a
        href={missing ? undefined : pdf}
        target="_blank"
        rel="noreferrer"
        className="bg-holo flex h-full min-h-0 snap-start flex-col gap-2 rounded-md p-2.5"
      >
        <span className="relative min-h-0 flex-1 rounded bg-on-glass">
          {missing ? (
            <span className="absolute inset-0 grid place-items-center text-sm">Preview coming soon</span>
          ) : (
            <Image src={image} alt="" fill className="object-contain" onError={() => setMissing(true)} />
          )}
        </span>
        <span className="break-words text-center text-sm leading-tight">{title}</span>
      </a>
    </TiltCard>
  );
}

export function CertificateCards() {
  return (
    <div className="grid h-full auto-cols-[min(21rem,80vw)] grid-flow-col grid-rows-1 content-center items-center gap-5 sm:grid-rows-2 sm:content-normal sm:items-stretch">
      {certificates.map((c) => (
        <CertificateCard key={c.pdf} {...c} />
      ))}
    </div>
  );
}
