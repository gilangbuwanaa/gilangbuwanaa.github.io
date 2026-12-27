# Panduan: dari clone hingga production

## 0. Kebutuhan
- Node.js 24, pnpm 10, Git
- Docker (untuk database lokal)
- Untuk production: database MySQL atau MongoDB, domain, dan hosting

## 1. Simpan template ke Git (sekali saja)
Buat repository kosong di GitHub, ekstrak `next-skeleton.zip`, lalu:

```bash
cd next-skeleton
git init -b main
pnpm install              # jika diminta: pnpm approve-builds
pnpm format
git add .
git commit -m "chore: template awal"
git remote add origin git@github.com:USERNAME/next-skeleton.git
git push -u origin main
```

## 2. Clone untuk aplikasi baru
Buat repository kosong `aplikasi-a`, lalu:

```bash
git clone git@github.com:USERNAME/next-skeleton.git aplikasi-a
cd aplikasi-a
git remote rename origin template
git remote add origin git@github.com:USERNAME/aplikasi-a.git
pnpm install
cp .env.example .env
```

Ubah `name` di `package.json` dan `src/config/app.ts`.

## 3. Konfigurasi `.env`

| Variabel | Isi |
|---|---|
| `NEXT_PUBLIC_APP_MODE` | `saas` atau `static` |
| `DB_PROVIDER` | `mysql` atau `mongodb` |
| `DATABASE_URL` | koneksi MySQL |
| `MONGODB_URI` | koneksi MongoDB |
| `BETTER_AUTH_SECRET` | hasil `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | alamat aplikasi |
| `GOOGLE_*`, `GITHUB_*` | opsional, untuk OAuth |

Jangan commit file `.env`. Untuk website statis, langsung lompat ke bagian 8.

## 4. Database lokal

**MySQL**
```bash
docker compose up -d mysql
pnpm prisma migrate dev --name init
pnpm prisma generate
```

**MongoDB** (set `DB_PROVIDER=mongodb`)
```bash
docker compose up -d mongodb
docker compose exec mongodb mongosh app --eval 'db.user.createIndex({email:1},{unique:true})'
```

## 5. Jalankan dan kembangkan
```bash
pnpm dev        # http://localhost:3000
```
Daftar akun, buka `/dashboard`, lalu coba `/components`.
Cara menambah fitur ada di `docs/API.md`.

## 6. Cek sebelum rilis
```bash
pnpm check
pnpm build
pnpm start
```

- [ ] `pnpm check` dan `pnpm build` berhasil
- [ ] Folder `src/app/components` dihapus
- [ ] Secret production berbeda dari lokal
- [ ] `BETTER_AUTH_URL` memakai domain `https://`
- [ ] Callback OAuth memakai domain production: `/api/auth/callback/google` dan `/github`
- [ ] Folder `prisma/migrations` dan `pnpm-lock.yaml` sudah di-commit
- [ ] Backup database aktif

> Template ini belum punya verifikasi email dan reset password. Tambahkan dulu sebelum dipakai pengguna umum.

```bash
git add .
git commit -m "feat: siap rilis"
git push -u origin main
```

## 7. Production (mode SaaS)

### Pilihan A: Vercel
1. Siapkan database online (MySQL terkelola atau MongoDB Atlas).
2. Import repository di Vercel.
3. Isi semua variabel dari bagian 3.
4. MySQL: dari komputer Anda, jalankan migrasi ke database production sebelum deploy:
   `DATABASE_URL="URL_PRODUCTION" pnpm prisma migrate deploy`
5. MongoDB: buat index unik `user.email` di database production.
6. Deploy, lalu pasang domain.

### Pilihan B: VPS (Ubuntu)
Pasang Node.js 24, pnpm, Nginx, dan PM2 (`npm i -g pm2`). Siapkan database production dengan password kuat. Jangan pakai `docker-compose.yml` bawaan, karena password-nya hanya untuk lokal.

```bash
git clone git@github.com:USERNAME/aplikasi-a.git
cd aplikasi-a
nano .env                       # isi nilai production
pnpm install --frozen-lockfile
pnpm prisma migrate deploy      # hanya MySQL
pnpm build
pm2 start pnpm --name aplikasi-a -- start -H 127.0.0.1
pm2 save
pm2 startup                     # jalankan perintah yang ditampilkan
```

`/etc/nginx/sites-available/aplikasi-a`:
```nginx
server {
    listen 80;
    server_name domain-anda.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/aplikasi-a /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d domain-anda.com
```

## 8. Production (mode statis)
```bash
NEXT_PUBLIC_APP_MODE=static pnpm build
```
Unggah isi folder `out/` ke hosting statis (Netlify, Cloudflare Pages, atau Nginx).

Untuk Nginx:
```nginx
root /var/www/portofolio;
location / { try_files $uri $uri.html $uri/ =404; }
error_page 404 /404.html;
```

Jika memakai GitHub Actions bawaan untuk mode statis, tambahkan `NEXT_PUBLIC_APP_MODE: static` di bagian `env`.

## 9. Update aplikasi di VPS
```bash
git pull
pnpm install --frozen-lockfile
pnpm prisma migrate deploy      # hanya MySQL
pnpm build
pm2 restart aplikasi-a
```

Setiap mengubah `schema.prisma` di lokal, jalankan `pnpm prisma migrate dev --name nama-perubahan`, lalu `pnpm prisma generate`, dan commit hasilnya.

## 10. Jika ada masalah

| Gejala | Periksa |
|---|---|
| Error Prisma client tidak ditemukan | `pnpm prisma generate` |
| Gagal konek database | `DB_PROVIDER`, URL, dan status database |
| Login gagal di production | `BETTER_AUTH_URL`, secret, HTTPS |
| Error 502 dari Nginx | `pm2 logs aplikasi-a` |
| Perubahan `NEXT_PUBLIC_*` tidak terasa | Build ulang |
