import Link from "next/link";
import { CodeXml, LayoutGrid, MapPin } from "lucide-react";
import { WinCard } from "./win-card";

const profileItems = [
  { label: "CLASS", lines: ["WEB APPLICATION", "DEVELOPER"], icon: LayoutGrid },
  { label: "LOCATION", lines: ["KAB. BEKASI", "INDONESIA"], icon: MapPin },
  { label: "STACKS", lines: ["JS, GO, MONGO DB"], icon: CodeXml, href: "/projects" },
];

export function ProfileCard() {
  return (
    <WinCard
      image="/img/home/pws-img.webp"
      alt="Foto Gilang"
      subtitle={
        <>
          <p className="text-sm">3.69 / 4.00</p>
          <p className="text-[10px]">INFORMATIC ENGINEERINGS</p>
        </>
      }
    >
      {profileItems.map(({ label, lines, icon: Icon, href }) => (
        <div key={label} className="flex items-center gap-4 border-b border-fg/20 py-3.5 last:pb-2">
          <div className="flex-1">
            <p className="text-xs">{label}</p>
            {lines.map((line) => (
              <p key={line} className="text-base leading-6 font-semibold">
                {line}
              </p>
            ))}
            {href && (
              <Link
                href={href}
                className="mt-1 flex h-6 w-full max-w-48 items-center justify-center rounded border border-fg text-xs hover:bg-primary hover:text-on-primary"
              >
                See More
              </Link>
            )}
          </div>
          <Icon className="mr-6 size-8 shrink-0" strokeWidth={1.75} aria-hidden />
        </div>
      ))}
    </WinCard>
  );
}
