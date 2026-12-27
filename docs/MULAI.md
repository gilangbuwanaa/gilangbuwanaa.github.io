# Mulai cepat

## Mode SaaS

1. Salin konfigurasi: `cp .env.example .env`
2. Isi `BETTER_AUTH_SECRET` (buat dengan `openssl rand -base64 32`).
3. Pasang dependensi: `pnpm install` (jika diminta: `pnpm approve-builds`).
4. Jalankan database: `docker compose up -d mysql` atau `docker compose up -d mongodb`.
5. Untuk MongoDB, ubah `DB_PROVIDER=mongodb`. Untuk MySQL, jalankan `pnpm db:push`.
6. Jalankan aplikasi: `pnpm dev`, lalu buka http://localhost:3000.

## Mode statis

Set `NEXT_PUBLIC_APP_MODE=static`, lalu `pnpm build`. Hasilnya di folder `out/`.
Login, dashboard, dan API tidak ikut dibuild.

## Login OAuth

Isi client ID dan secret di `.env`. Callback URL:

- `http://localhost:3000/api/auth/callback/google`
- `http://localhost:3000/api/auth/callback/github`

## Kustomisasi

| Ingin mengubah                          | File                  |
| --------------------------------------- | --------------------- |
| Nama aplikasi, pilihan font             | `src/config/app.ts`   |
| Font custom (taruh file di `src/fonts`) | `src/config/fonts.ts` |
| Warna terang dan gelap                  | `src/app/globals.css` |

## Jadikan user sebagai admin

Ubah `role` user menjadi `admin` di database.
