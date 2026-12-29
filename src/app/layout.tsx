import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { appConfig } from "@/config/app";
import { fonts } from "@/config/fonts";
import { SettingsLoader } from "@/components/home/accessibility-settings";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";

export const metadata = { title: appConfig.name };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={fonts[appConfig.font].variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          forcedTheme={appConfig.themeToggle ? undefined : "light"}
          defaultTheme="light"
          enableSystem={false}
        >
          <Navbar />
          <SettingsLoader />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
