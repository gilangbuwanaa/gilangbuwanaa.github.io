import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Input({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="grid gap-1 text-sm font-medium">
      {label}
      <input
        {...props}
        className={cn(
          "h-10 rounded-lg border border-line bg-bg px-3 font-normal focus-visible:outline-2 focus-visible:outline-primary",
          className,
        )}
      />
    </label>
  );
}
