import type { ReactNode } from "react";
import { TiltCard } from "./tilt-card";

type Props = { image: string; alt: string; subtitle: ReactNode; children: ReactNode };

export function WinCard({ image, alt, subtitle, children }: Props) {
  return (
    <TiltCard className="max-w-82" shineClassName="rounded-sm">
      <div className="w-full rounded-sm border border-black/15 bg-white/10 px-5 pt-5 pb-3 shadow-[inset_0_0_16px_rgba(255,255,255,0.6),0_2px_10px_rgba(0,0,0,0.05)]">
        <div className="flex gap-3 border-b border-black/20 pb-2.5">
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
