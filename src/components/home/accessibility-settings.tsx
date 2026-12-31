"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { appConfig } from "@/config/app";

const options = [
  { key: "text", value: "large", label: "Larger text" },
  { key: "contrast", value: "high", label: "High contrast" },
  { key: "motion", value: "reduce", label: "Reduce motion" },
];

// Pasang sekali di layout.tsx supaya pengaturan berlaku di semua halaman
export function SettingsLoader() {
  useEffect(() => {
    try {
      for (const o of options) {
        if (localStorage.getItem(o.key) === o.value) document.documentElement.dataset[o.key] = o.value;
      }
    } catch {}
  }, []);
  return null;
}

// Hanya dirender saat modal terbuka, jadi aman membaca document
export function AccessibilitySettings() {
  const [data, setData] = useState(() => ({ ...document.documentElement.dataset }));
  const { resolvedTheme, setTheme } = useTheme();

  function toggle(key: string, value: string, on: boolean) {
    const root = document.documentElement;
    if (on) root.setAttribute(`data-${key}`, value);
    else root.removeAttribute(`data-${key}`);
    try {
      localStorage.setItem(key, on ? value : "");
    } catch {}
    setData({ ...root.dataset });
  }

  return (
    <div className="grid gap-3">
      {appConfig.themeToggle && (
        <label className="flex items-center justify-between gap-3">
          Tema gelap
          <input
            type="checkbox"
            role="switch"
            aria-label="Tema gelap"
            checked={resolvedTheme === "dark"}
            onChange={(event) => setTheme(event.target.checked ? "dark" : "light")}
            className="size-5 accent-primary"
          />
        </label>
      )}
      {options.map((o) => (
        <label key={o.key} className="flex items-center justify-between gap-3">
          {o.label}
          <input
            type="checkbox"
            checked={data[o.key] === o.value}
            onChange={(e) => toggle(o.key, o.value, e.target.checked)}
            className="size-5 accent-primary"
          />
        </label>
      ))}
    </div>
  );
}
