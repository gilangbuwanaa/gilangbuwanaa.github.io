import type { ReactNode } from "react";
import Link from "next/link";
import { TiltCard } from "@/components/ui/tilt-card";

export const statuses = {
  "401": { title: "Unauthorized", message: "You need to sign in to see this page." },
  "403": { title: "Access forbidden!", message: "You don't have permission to see this page." },
  "404": { title: "Page not found!", message: "It's still under construction, maybe come back again later ^^" },
  "500": { title: "Something broke!", message: "This page failed to load. Please try again." },
  "503": { title: "Under maintenance", message: "We'll be back soon, please check again later." },
};

export type StatusCode = keyof typeof statuses;

export const pill =
  "rounded-full bg-on-glass/70 px-10 py-1.5 text-xs font-medium text-ink uppercase hover:bg-on-glass focus-visible:outline-2 focus-visible:outline-on-glass";

export function StatusScreen({ code, action }: { code: StatusCode; action?: ReactNode }) {
  const { title, message } = statuses[code];

  return (
    // fixed: menutupi header, sesuai desain Figma
    <div className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-bg p-4">
      <p aria-hidden className="absolute text-[clamp(9rem,42vw,22rem)] leading-none font-bold select-none">
        {code}
      </p>
      <TiltCard className="relative z-10 max-w-sm translate-y-10" max={8} shineClassName="rounded-2xl">
        {" "}
        <div className="grid justify-items-center gap-4 rounded-2xl border border-on-glass/20 bg-linear-to-b from-glass from-60% to-glass-tint px-6 py-10 text-center text-on-glass backdrop-blur-xl">
          <h1 className="text-xl font-semibold">
            Oops
            <br />
            {title}
          </h1>
          <p className="text-xs">{message}</p>
          {action ?? (
            <Link href="/" className={pill}>
              Back to homepage
            </Link>
          )}
        </div>
      </TiltCard>
    </div>
  );
}
