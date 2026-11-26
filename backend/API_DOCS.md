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
