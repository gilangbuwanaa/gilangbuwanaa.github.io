"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";

type Props = { page: number; hasNext: boolean; onChange: (page: number) => void };

export function Pagination({ page, hasNext, onChange }: Props) {
  return (
    <nav aria-label="Halaman" className="flex items-center justify-end gap-3 text-sm">
      <Button variant="outline" aria-label="Sebelumnya" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <ChevronLeft className="size-4" />
      </Button>
      <span>Halaman {page}</span>
      <Button variant="outline" aria-label="Berikutnya" disabled={!hasNext} onClick={() => onChange(page + 1)}>
        <ChevronRight className="size-4" />
      </Button>
    </nav>
  );
}
