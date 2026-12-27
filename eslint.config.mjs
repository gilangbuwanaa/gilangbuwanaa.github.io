import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...next,
  ...typescript,
  prettier,
  globalIgnores([".next/**", "out/**", "src/generated/**", "next-env.d.ts"]),
]);
