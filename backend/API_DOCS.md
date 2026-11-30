# Dokumentasi API Glowify Backend

Base URL lokal: `http://localhost:4000`

Semua response menggunakan `NextResponse` dengan format konsisten:
```json
// Sukses (HTTP 200 / 201)
{
  "success": true,
  "metadata": { "message": "Success", "status": 200 },
  "status": 200,
  "data": ...
}

// Error (HTTP 400 / 401 / 404 / 409 / 500)
{
  "success": false,
  "metadata": { "message": "Pesan error", "status": 400 },
  "status": 400,
  "message": "Pesan error"
}
```

---

## 1. Healthcheck
- **GET** `/api/health`

---

## 2. Auth (Untuk CMS)
Akun admin default hasil seed:
- **Email:** `admin@glowify.id`
- **Password:** `admin123`

### Login
- **POST** `/api/auth/login`
- Body:
```json
{
  "email": "admin@glowify.id",
  "password": "admin123"
}
```
- Response: mengembalikan `{ token, admin }` dan otomatis menyetel cookie `glowify_token`. CMS bisa memakai cookie (`credentials: "include"`) atau header `Authorization: Bearer <token>`.

### Cek Admin Aktif
- **GET** `/api/auth/me` *(Butuh token/cookie)*

### Logout
- **POST** `/api/auth/logout`

---

## 3. Produk (Untuk Frontend & CMS)

### List Produk
- **GET** `/api/products`
- Query opsional:
  - `category`: `cleanser` | `toner` | `serum` | `moisturizer` | `sunscreen`
  - `skinType`: `oily` | `dry` | `combination` | `sensitive` | `all`
  - `concern`: `acne` | `dullness` | `aging` | `barrier` | `hydration`
  - `q`: kata kunci pencarian nama/deskripsi/kandungan
  - `includeInactive=true`: sertakan produk nonaktif (untuk CMS)

### Detail Produk
- **GET** `/api/products/[id]` *(bisa pakai ID angka atau slug)*

### Tambah Produk *(Admin CMS)*
- **POST** `/api/products`
- Body:
```json
{
  "name": "Glowify Vitamin C Serum",
  "category": "serum",
  "skinType": "combination",
  "concern": "dullness",
  "price": 125000,
  "description": "Serum vitamin C untuk mencerahkan kulit.",
  "ingredients": "Ascorbic Acid, Ferulic Acid, Vitamin E",
  "imageUrl": "https://placehold.co/600x600",
  "isActive": true
}
```
- Mengembalikan `201` jika berhasil, atau `409 Conflict` jika `slug` yang dikirim sudah digunakan.

### Edit Produk *(Admin CMS)*
- **PATCH** `/api/products/[id]`

### Hapus Produk *(Admin CMS)*
- **DELETE** `/api/products/[id]`

---

## 4. Pendaftaran Mitra (Untuk Frontend & CMS)

### Kirim Pengajuan Mitra *(Frontend)*
- **POST** `/api/partners`
- Body:
```json
{
  "businessName": "Klinik Glow Lampung",
  "partnerType": "klinik",
  "contactName": "Siti Aminah",
  "phone": "08123456789",
  "email": "halo@klinikglow.id",
  "address": "Jl. Kartini No. 10, Bandar Lampung",
  "notes": "Ingin kerja sama stok produk"
}
```
Nilai `partnerType`: `klinik` | `toko` | `reseller`.
- Mengembalikan `201` jika berhasil, atau `409 Conflict` jika sudah ada pengajuan berstatus `pending` dengan `email` yang sama.

### List Pengajuan Mitra *(Admin CMS)*
- **GET** `/api/partners` *(opsional `?status=pending|approved|rejected`)*

### Update Status Mitra *(Admin CMS)*
- **PATCH** `/api/partners/[id]`
- Body:
```json
{
  "status": "approved",
  "notes": "Disetujui untuk tahap pengiriman starter kit"
}
```

---

## 5. Skin Quiz *(Frontend)*
- **POST** `/api/quiz/recommend`
- Body:
```json
{
  "skinType": "oily",
  "concern": "acne"
}
```
- Response: `routine` (ringkasan, langkah pagi & malam) dan `recommendedProducts` (maksimal 4 produk yang paling cocok).

---

## 6. Glow AI *(Frontend)*
- **POST** `/api/ai/chat`
- Body:
```json
{
  "message": "Kulit saya berminyak dan berjerawat, kandungan apa yang cocok?"
}
```
- Jika `GEMINI_API_KEY` diisi di `.env`, jawaban berasal dari Gemini. Jika kosong, backend tetap membalas menggunakan rekomendasi lokal dari katalog database.
