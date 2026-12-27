# Tooling

| Perintah                            | Fungsi                      |
| ----------------------------------- | --------------------------- |
| `pnpm lint` / `pnpm lint:fix`       | Cek / perbaiki masalah kode |
| `pnpm format` / `pnpm format:check` | Rapikan / cek format        |
| `pnpm typecheck`                    | Cek tipe TypeScript         |
| `pnpm test` / `pnpm test:watch`     | Jalankan test               |
| `pnpm check`                        | Semua pengecekan di atas    |

## Pre-commit

Husky menjalankan lint dan format pada file yang di-commit. Aktif setelah `git init` lalu `pnpm install`.

## Test

Taruh file di `tests/` dengan akhiran `.test.ts`.

## CI

GitHub Actions menjalankan `pnpm check` dan `pnpm build` pada setiap push dan pull request.
Commit `pnpm-lock.yaml` agar versi dependensi konsisten.
