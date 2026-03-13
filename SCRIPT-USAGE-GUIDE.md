# 🚀 Script Input Nilai Otomatis - Usage Guide

## 📌 Overview

Script ini mengotomatisasi input nilai, deskripsi capaian, dan catatan guru untuk 16 mahasiswa mata kuliah **Desain Kreatif Digital 1**.

## ⚡ Quick Start (3 Langkah)

### 1. Setup Environment
```bash
# Copy template
cp scripts/.env.example scripts/.env.local

# Edit .env.local dengan nilai yang sesuai
# BASE_URL, GURU_ID, MATA_KULIAH_ID, AUTH_TOKEN
```

### 2. Jalankan Script
```bash
npm run input:nilai
```

### 3. Verifikasi Hasil
- Cek output di console
- Verifikasi di database atau UI

## 📚 Dokumentasi

Semua dokumentasi tersedia di folder `scripts/`:

| File | Deskripsi |
|------|-----------|
| **[scripts/INDEX.md](scripts/INDEX.md)** | Navigasi lengkap semua file |
| **[scripts/QUICK-REFERENCE.md](scripts/QUICK-REFERENCE.md)** | Quick reference guide |
| **[scripts/SETUP-GUIDE.md](scripts/SETUP-GUIDE.md)** | Panduan setup detail |
| **[scripts/README-INPUT-NILAI.md](scripts/README-INPUT-NILAI.md)** | Dokumentasi lengkap |
| **[scripts/CHECKLIST.md](scripts/CHECKLIST.md)** | Pre-execution checklist |
| **[SCRIPT-INPUT-NILAI-SUMMARY.md](SCRIPT-INPUT-NILAI-SUMMARY.md)** | Ringkasan lengkap |

## 🎯 Pilih Script yang Sesuai

### Untuk Quick Setup
```bash
node scripts/input-nilai-otomatis.js
```

### Untuk Development
```bash
npx ts-node scripts/input-nilai-otomatis.ts
```

### Untuk Production (Recommended) ⭐
```bash
npm run input:nilai
# atau
npx ts-node scripts/input-nilai-advanced.ts
```

## 🔑 Environment Variables

Buat file `scripts/.env.local`:

```bash
BASE_URL=http://localhost:3000
GURU_ID=your-guru-id
MATA_KULIAH_ID=your-mata-kuliah-id
AUTH_TOKEN=your-auth-token
```

## 📊 Data Input

**16 Mahasiswa** dengan:
- Nilai Formatif, Kompetensi, Portofolio
- Deskripsi Capaian
- Catatan Guru

## ✅ Output Sukses

```
✓ Berhasil: 16 mahasiswa
✗ Gagal: 0 mahasiswa
📈 Total: 16 mahasiswa
```

## 🆘 Bantuan

1. Baca [scripts/INDEX.md](scripts/INDEX.md) untuk navigasi lengkap
2. Lihat [scripts/SETUP-GUIDE.md](scripts/SETUP-GUIDE.md) untuk troubleshooting
3. Jalankan `bash scripts/test-api-manual.sh` untuk test API

## 📞 Support

- 📖 Dokumentasi: Lihat folder `scripts/`
- 🧪 Testing: `bash scripts/test-api-manual.sh`
- 🆘 Bantuan: Hubungi tim development

---

**Versi:** 1.0.0 | **Updated:** March 2026

👉 **Mulai dari sini:** [scripts/INDEX.md](scripts/INDEX.md)
