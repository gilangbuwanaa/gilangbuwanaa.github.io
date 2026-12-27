import type { NextConfig } from "next";

const isStatic = process.env.NEXT_PUBLIC_APP_MODE === "static";
const base = ["tsx", "ts"];

// File *.server.ts(x) hanya menjadi route pada mode saas.
const config: NextConfig = isStatic
  ? { output: "export", pageExtensions: base, images: { unoptimized: true } }
  : { pageExtensions: ["server.tsx", "server.ts", ...base] };

export default config;
