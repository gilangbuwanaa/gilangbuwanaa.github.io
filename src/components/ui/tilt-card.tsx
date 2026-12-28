"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; className?: string; max?: number };

export function TiltCard({ children, className, max = 6 }: Props) {
  const inner = useRef<HTMLDivElement>(null);

  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !inner.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5; // -0.5 sampai 0.5
    const y = (e.clientY - box.top) / box.height - 0.5;
    inner.current.style.transform = `perspective(800px) rotateX(${-y * max * 2}deg) rotateY(${x * max * 2}deg)`;
  }

  function reset() {
    if (inner.current) inner.current.style.transform = "";
  }

  return (
    <div onPointerMove={move} onPointerLeave={reset} className={cn("w-full", className)}>
      <div
        ref={inner}
        className="transition-transform duration-150 ease-out will-change-transform motion-reduce:transform-none!"
      >
        {children}
      </div>
    </div>
  );
}
