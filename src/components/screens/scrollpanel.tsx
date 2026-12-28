"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function ScrollPanel({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let position = 0;
    let target = 0;
    let drag: { x: number; scroll: number; lastX: number; time: number; speed: number } | null = null;
    let moved = false;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const step = () => {
      position += (target - position) * (reduced ? 1 : 0.12); // makin kecil, makin lembut
      el.scrollLeft = position;
      frame = Math.abs(target - position) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    const glideTo = (x: number) => {
      target = Math.max(0, Math.min(x, el.scrollWidth - el.clientWidth));
      if (!frame) {
        position = el.scrollLeft;
        frame = requestAnimationFrame(step);
      }
    };

    const onWheel = (e: WheelEvent) => {
      // Zoom dan geser horizontal trackpad dibiarkan ditangani browser
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return stop();
      const card = (e.target as Element).closest("article");
      if (card && card.scrollHeight > card.clientHeight) return;
      e.preventDefault();
      glideTo((frame ? target : el.scrollLeft) + e.deltaY * (e.deltaMode === 1 ? 16 : 1));
    };

    // Geser dengan mouse. Swipe jari sudah ditangani browser.
    const onDown = (e: PointerEvent) => {
      stop();
      moved = false;
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, scroll: el.scrollLeft, lastX: e.clientX, time: e.timeStamp, speed: 0 };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const distance = e.clientX - drag.x;
      if (Math.abs(distance) > 5) moved = true;
      if (!moved) return;
      el.scrollLeft = drag.scroll - distance;
      drag.speed = (e.clientX - drag.lastX) / Math.max(1, e.timeStamp - drag.time);
      drag.lastX = e.clientX;
      drag.time = e.timeStamp;
    };
    const onUp = (e: PointerEvent) => {
      // Lanjut meluncur jika dilepas saat masih bergerak
      if (drag && moved && e.timeStamp - drag.time < 80) glideTo(el.scrollLeft - drag.speed * 200);
      drag = null;
    };
    // Setelah menggeser, jangan sampai tautan di kartu ikut terbuka
    const onClick = (e: MouseEvent) => {
      if (!moved) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    };
    const noNativeDrag = (e: DragEvent) => e.preventDefault();

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dragstart", noNativeDrag);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      stop();
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("dragstart", noNativeDrag);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div role="dialog" aria-label={label} className="fixed inset-4 z-20 lg:absolute lg:inset-x-0 lg:top-4 lg:bottom-10">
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
        className="absolute top-2 right-2 rounded-full bg-on-primary p-2 shadow lg:hidden"
      >
        <X className="size-5" />
      </button>
    </div>
  );
}
