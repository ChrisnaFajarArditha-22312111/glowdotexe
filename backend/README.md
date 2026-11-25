# Glowify Backend

Backend REST API untuk proyek **Glowify** menggunakan **Next.js 15 App Router**, **Prisma**, dan **SQLite**.

## Cara Menjalankan

1. Masuk ke folder `backend`:
   ```bash
   cd backend
   ```
2. Install dependensi:
   ```bash
   npm install
   ```
3. Pastikan file `.env` sudah ada (bisa salin dari `.env.example`):
   ```bash
   cp .env.example .env
   ```
4. Buat tabel database dan isi data awal (seeding):
   ```bash
   npm run db:push
   npm run db:seed
   ```
5. Jalankan server development (port default `4000`):
   ```bash
   npm run dev
   ```

## Akun Admin Default (Hasil Seed)
- **Email:** `admin@glowify.id`
- **Password:** `admin123`

## Pemeriksaan, Build, & E2E Test
```bash
npm run lint
npm run build
npm run test:e2e
```

Lihat daftar lengkap endpoint dan contoh payload di [API_DOCS.md](API_DOCS.md).
