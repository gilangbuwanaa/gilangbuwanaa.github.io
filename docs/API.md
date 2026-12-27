# REST API

Semua endpoint di bawah ini butuh login.

| Method | Endpoint            | Body / query         |
| ------ | ------------------- | -------------------- |
| GET    | `/api/v1/items`     | `?page=1&limit=20`   |
| POST   | `/api/v1/items`     | `{ "name": "Kopi" }` |
| PATCH  | `/api/v1/items/:id` | `{ "name": "Teh" }`  |
| DELETE | `/api/v1/items/:id` | tidak ada            |

Format response:

```json
{ "success": true, "data": {} }
{ "success": false, "error": "Pesan error" }
```

## Menambah fitur

1. Tambah model di `prisma/schema.prisma` (MySQL), lalu `pnpm db:push`.
2. Buat interface dan implementasinya di `src/server/repositories`.
3. Buat `route.server.ts` di `src/app/api/v1/<fitur>`, bungkus dengan `handle()`.
4. Halaman yang butuh server diberi nama `page.server.tsx`.

Gunakan `requireUser()` untuk wajib login, `requireUser("admin")` khusus admin.
