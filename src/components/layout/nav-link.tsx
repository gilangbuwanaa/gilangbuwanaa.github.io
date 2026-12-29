"use client";
import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

type Props = ComponentProps<typeof Link> & { href: string };

export function Navmenu({ href, className, children, ...props }: Props) {
  const active = usePathname() === href;

  return (
    <Link
      {...props}
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex flex-col items-center gap-1 border-b pb-1 text-[11px] font-medium sm:flex-row sm:gap-2 sm:text-base",
        "focus-visible:outline-2 focus-visible:outline-primary",
        active
          ? "border-primary font-bold text-primary"
          : "border-transparent hover:border-dashed hover:border-primary",
        className,
      )}
    >
      {children}
    </Link>
  );
}
