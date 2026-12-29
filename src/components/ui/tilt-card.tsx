"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  max?: number;
  /** Kilau holografik saat hover */
  shine?: boolean;
  /** Samakan dengan radius kartu di dalamnya */
  shineClassName?: string;
};

export function TiltCard({ children, className, max = 6, shine = true, shineClassName = "rounded-md" }: Props) {
  const inner = useRef<HTMLDivElement>(null);

  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !inner.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width; // 0 sampai 1
    const y = (e.clientY - box.top) / box.height;
    const style = inner.current.style;
    style.transform = `perspective(800px) rotateX(${(0.5 - y) * max * 2}deg) rotateY(${(x - 0.5) * max * 2}deg)`;
    style.setProperty("--mx", `${x * 100}%`);
    style.setProperty("--my", `${y * 100}%`);
  }

  function reset() {
    if (inner.current) inner.current.style.transform = "";
  }

  return (
    <div onPointerMove={move} onPointerLeave={reset} className={cn("holo-group w-full", className)}>
      <div
        ref={inner}
        className="relative transition-transform duration-150 ease-out will-change-transform motion-reduce:transform-none!"
      >
        {children}
        {shine && (
          <>
            <div aria-hidden className={cn("holo-layer holo-color", shineClassName)} />
            <div aria-hidden className={cn("holo-layer holo-glare", shineClassName)} />
          </>
        )}
      </div>
    </div>
  );
}
