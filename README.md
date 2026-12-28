[# Next.js Skeleton](https://github.com/gilangbuwanaa/nextskel)

Template untuk memulai aplikasi SaaS atau website statis. Clone, atur konfigurasi, lalu kembangkan.

## Daftar isi

- [Mulai cepat](docs/MULAI.md)
- [Komponen UI](docs/KOMPONEN.md)
- [Menambah fitur dan REST API](docs/API.md)
- [Tooling dan testing](docs/TOOLING.md)

## Stack

| Kebutuhan   | Pilihan                                |
| ----------- | -------------------------------------- |
| Framework   | Next.js 16, TypeScript                 |
| Styling     | Tailwind CSS 4, lucide-react           |
| Database    | MySQL (Prisma) atau MongoDB (Mongoose) |
| Autentikasi | Better Auth                            |

## Struktur

```
src/
  app/             halaman dan REST API
  components/ui/   komponen reusable
  config/          nama aplikasi dan font
  server/          auth, database, repository
```
