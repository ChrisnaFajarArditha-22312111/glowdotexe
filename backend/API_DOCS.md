# Dokumentasi API Glowify Backend

Base URL lokal: `http://localhost:4000`

Semua response menggunakan format konsisten:
```json
// Sukses
{ "success": true, "data": ... }

// Error
{ "success": false, "message": "Pesan error" }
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

