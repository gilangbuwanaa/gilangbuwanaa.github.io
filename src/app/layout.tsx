import type { ReactNode } from "react";
import Link from "next/link";
import { ThemeProvider } from "next-themes";
import { ThemeToggle } from "@/components/theme-toggle";
import { ToastProvider } from "@/components/ui";
import { appConfig } from "@/config/app";
import { fonts } from "@/config/fonts";
import "./globals.css";

export const metadata = { title: appConfig.name };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={fonts[appConfig.font].variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class">
          <ToastProvider>
            <header className="mx-auto flex max-w-4xl items-center gap-4 p-4">
              <Link href="/" className="mr-auto font-semibold">
                {appConfig.name}
              </Link>
              {appConfig.authEnabled && <Link href="/dashboard">Dashboard</Link>}
              <ThemeToggle />
            </header>
            <main className="mx-auto max-w-4xl p-4">{children}</main>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
