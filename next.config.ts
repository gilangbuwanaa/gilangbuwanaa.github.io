import type { NextConfig } from "next";

// Static export untuk GitHub Pages
const config: NextConfig = { output: "export", images: { unoptimized: true } };

export default config;
