"use client";
import Image from "next/image";
import { useCallback, useState } from "react";
import { ChevronDown, MapPin, SquareArrowOutUpRight } from "lucide-react";
import { education, organizations, type Organization } from "@/data/education";
import { CertificateCards } from "./certificate-grid";
import { OrganizationModal } from "./organization-modal";
import { ResearchCards } from "./research-cards";
import { ScrollPanel } from "./scroll-panel";

const links = [
  { id: "research", label: "Research & Academic Works", Cards: ResearchCards },
  { id: "certificates", label: "Certifications & Training", Cards: CertificateCards },
] as const;

type Active = Organization | (typeof links)[number] | null;

export function EducationView() {
  const [showOrgs, setShowOrgs] = useState(true);
  const [active, setActive] = useState<Active>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1fr_24rem] lg:gap-16">
      <div className="relative h-0 min-w-0 lg:h-auto">
        <div className="absolute top-1/2 left-[42%] aspect-square w-[min(80%,34rem)] -translate-1/2">
          <Image
            src="/img/education/ulbi-blur.webp"
            alt=""
            fill
            className="hidden animate-spin-slow object-contain motion-reduce:animate-none lg:block"
          />
        </div>
        <Image
          src="/img/education/person-toga.webp"
          alt="Gilang Andhika Buwana in graduation attire"
          fill
          loading="lazy"
          className="hidden object-contain object-bottom lg:block"
        />
        {active && "photos" in active && <OrganizationModal key={active.id} org={active} onClose={close} />}
        {active && "Cards" in active && (
          <ScrollPanel
            key={active.id}
            label={active.label}
            onClose={close}
            mobileBackdropBlur={active.id === "certificates"}
          >
            <active.Cards />
          </ScrollPanel>
        )}
      </div>

      <section className="self-center pb-10">
        <div className="flex justify-between gap-4 text-sm uppercase">
          <p>{education.program}</p>
          <p>{education.period}</p>
        </div>
        <h1 className="mt-3 text-3xl leading-normal font-extrabold uppercase">{education.school}</h1>
        <p className="mt-2 inline-flex items-center gap-2 rounded bg-fg px-3 py-1.5 text-sm text-bg uppercase">
          <MapPin className="size-4" aria-hidden /> {education.city}
        </p>

        <button
          type="button"
          onClick={() => setShowOrgs(!showOrgs)}
          aria-expanded={showOrgs}
          className="mt-10 flex items-center gap-3 rounded border-2 border-fg px-4 py-3 text-sm font-semibold uppercase"
        >
          Organizations <ChevronDown className={`size-5 transition-transform ${showOrgs ? "rotate-180" : ""}`} />
        </button>
        {showOrgs && (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {organizations.map((org) => (
              <button
                key={org.id}
                type="button"
                onClick={() => setActive(org)}
                aria-label={`Open ${org.name} photos`}
                className={`border-b-2 pb-1 ${active?.id === org.id ? "border-accent" : "border-transparent"}`}
              >
                <span className="relative block aspect-video overflow-hidden rounded-md">
                  <Image src={org.thumb} alt="" fill className="object-cover transition-transform hover:scale-105" />
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-3">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => setActive(active?.id === link.id ? null : link)}
              aria-expanded={active?.id === link.id}
              className={`flex items-center justify-between gap-3 rounded border-2 px-3 py-3 text-left text-sm uppercase hover:border-fg/10 hover:font-medium ${active?.id === link.id ? "border-fg/10" : "border-line"}`}
            >
              {link.label} <SquareArrowOutUpRight className="size-5 shrink-0" aria-hidden />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
