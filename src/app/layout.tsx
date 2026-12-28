import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { appConfig } from "@/config/app";
import { fonts } from "@/config/fonts";
import "./globals.css";
import { Navbar } from "@/components/ui/navbar";

export const metadata = { title: appConfig.name };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={fonts[appConfig.font].variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" forcedTheme="light" defaultTheme="light">
          <Navbar className="max-w-7xl mx-auto px-4 py-4" />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
