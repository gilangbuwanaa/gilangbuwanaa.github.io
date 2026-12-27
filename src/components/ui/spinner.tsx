import { LoaderCircle } from "lucide-react";

export function Spinner({ label = "Memuat..." }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-2 py-10 text-muted">
      <LoaderCircle className="size-5 animate-spin" aria-hidden /> {label}
    </div>
  );
}
