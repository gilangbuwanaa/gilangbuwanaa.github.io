"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useHorizontalScroll } from "@/hooks/use-horizontal-scroll";

export function ScrollPanel({
  label,
  onClose,
  children,
  mobileBackdropBlur = false,
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
  mobileBackdropBlur?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useHorizontalScroll(track);

  return (
    <div
      role="dialog"
      aria-label={label}
      className={`fixed inset-4 z-20 lg:absolute lg:inset-x-0 lg:top-4 lg:bottom-10 ${
        mobileBackdropBlur ? "backdrop-blur-sm lg:backdrop-blur-none" : ""
      }`}
    >
      <div
        ref={track}
        tabIndex={0}
        className="flex h-full cursor-grab gap-5 overflow-x-auto overscroll-x-contain scrollbar-none select-none active:cursor-grabbing pointer-coarse:snap-x"
      >
        {children}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-2 right-2 z-30 rounded-full bg-surface p-2 shadow lg:hidden"
      >
        <X className="size-5" />
      </button>
    </div>
  );
}
