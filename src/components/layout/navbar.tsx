import type { HTMLAttributes } from "react";
import { AppWindow, BriefcaseBusiness, GraduationCap, House } from "lucide-react";
import { Navmenu } from "@/components/layout/nav-link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { appConfig } from "@/config/app";
import { cn } from "@/lib/cn";

const menus = [
  { href: "/", label: "HOME", icon: House },
  { href: "/education", label: "EDUCATION", icon: GraduationCap },
  { href: "/experiences", label: "EXPERIENCES", icon: BriefcaseBusiness },
  { href: "/projects", label: "PROJECTS", icon: AppWindow },
];

export function Navbar({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <header
      {...props}
      className={cn(
        "mx-auto flex w-full max-w-7xl flex-col gap-4 p-4 md:flex-row md:items-start md:justify-between",
        className,
      )}
    >
      <div>
        <p className="text-2xl font-bold">PORTFOLIO</p>
        <p>Porto v03.3.3</p>
      </div>
      <nav aria-label="Menu utama" className="grid grid-cols-4 gap-2 sm:flex sm:gap-8">
        {menus.map(({ href, label, icon: Icon }) => (
          <Navmenu key={href} href={href}>
            <Icon className="size-4" aria-hidden />
            {label}
          </Navmenu>
        ))}
        {appConfig.themeToggle && <ThemeToggle />}
      </nav>
    </header>
  );
}
