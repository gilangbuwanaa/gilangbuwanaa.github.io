import type { ReactNode } from "react";
import { TiltCard } from "@/components/ui/tilt-card";

type Props = { image: string; alt: string; subtitle: ReactNode; children: ReactNode };

export function WinCard({ image, alt, subtitle, children }: Props) {
  return (
    <TiltCard className="w-full max-w-none lg:max-w-82" shineClassName="rounded-sm">
      <div className="w-full rounded-sm border border-fg/15 bg-surface/10 px-5 pt-5 pb-3 shadow-(--shadow-card)">
        <div className="flex gap-3 border-b border-fg/20 pb-2.5">
          <img className="size-20 shrink-0 rounded object-cover" src={image} alt={alt} />
          <div>
            <h2 className="text-base leading-6 font-semibold">GILANG ANDHIKA BUWANA</h2>
            {subtitle}
          </div>
        </div>
        {children}
      </div>
    </TiltCard>
  );
}
