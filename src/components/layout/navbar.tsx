"use client";
import { useState, type HTMLAttributes } from "react";
import { AppWindow, BriefcaseBusiness, GraduationCap, House, Menu, X } from "lucide-react";
import { Navmenu } from "@/components/layout/nav-link";
import { cn } from "@/lib/cn";

const menus = [
  { href: "/", label: "HOME", icon: House },
  { href: "/education", label: "EDUCATION", icon: GraduationCap },
  { href: "/experiences", label: "EXPERIENCES", icon: BriefcaseBusiness },
  { href: "/projects", label: "PROJECTS", icon: AppWindow },
];

export function Navbar({ className, ...props }: HTMLAttributes<HTMLElement>) {
  const [open, setOpen] = useState(false);
  return (
    <header
      {...props}
      className={cn(
        "relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 p-4",
        className,
      )}
    >
      <div>
        <p className="text-2xl font-bold">PORTFOLIO</p>
        <p>Porto v03.4.1</p>
      </div>
      <button
        type="button"
        className="inline-flex size-10 items-center justify-center rounded-lg border border-line md:hidden"
        aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      <nav
        id="primary-navigation"
        aria-label="Menu utama"
        className={cn(
          "absolute inset-x-4 top-full grid grid-cols-2 gap-2 rounded-xl border border-line bg-surface p-3 shadow-xl md:static md:flex md:w-auto md:items-center md:gap-8 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none",
          open ? "grid" : "hidden",
        )}
      >
        {menus.map(({ href, label, icon: Icon }) => (
          <Navmenu
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="min-h-12 flex-row justify-start rounded-lg border-0 px-3 text-sm hover:bg-background md:min-h-0 md:rounded-none md:px-0 md:text-base md:hover:bg-transparent"
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </Navmenu>
        ))}
      </nav>
    </header>
  );
}
