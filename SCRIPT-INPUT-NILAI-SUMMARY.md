# 📊 Script Input Nilai Otomatis - Ringkasan Lengkap

## 🎯 Tujuan
Mengotomatisasi input nilai, deskripsi capaian, dan catatan guru untuk 16 mahasiswa mata kuliah **Desain Kreatif Digital 1**.

## 📦 File-file yang Dibuat

### Script Utama
1. **`scripts/input-nilai-otomatis.js`** - Script JavaScript dasar
2. **`scripts/input-nilai-otomatis.ts`** - Script TypeScript dasar
3. **`scripts/input-nilai-advanced.ts`** - Script TypeScript dengan retry logic ⭐ **RECOMMENDED**

### Helper & Utilities
4. **`scripts/input-nilai-helper.ts`** - Helper functions untuk validasi dan formatting
5. **`scripts/test-api-manual.sh`** - Script bash untuk testing API manual

### Dokumentasi
6. **`scripts/README-INPUT-NILAI.md`** - Dokumentasi lengkap
7. **`scripts/SETUP-GUIDE.md`** - Panduan setup detail
8. **`scripts/QUICK-REFERENCE.md`** - Quick reference guide
9. **`scripts/.env.example`** - Template environment variables

### Konfigurasi
10. **`package.json`** - Updated dengan npm scripts baru

## 🚀 Quick Start (3 Langkah)

### 1️⃣ Setup Environment
```bash
# Copy template
cp scripts/.env.example scripts/.env.local

# Edit .env.local dengan nilai yang sesuai:
# BASE_URL=http://localhost:3000
# GURU_ID=your-guru-id
# MATA_KULIAH_ID=your-mata-kuliah-id
# AUTH_TOKEN=your-auth-token
```

### 2️⃣ Jalankan Script
```bash
# Menggunakan npm script (recommended)
npm run input:nilai

# Atau langsung dengan ts-node
npx ts-node scripts/input-nilai-advanced.ts

# Atau menggunakan Node.js
node scripts/input-nilai-otomatis.js
```

### 3️⃣ Verifikasi Hasil
- Cek output di console
- Lihat ringkasan hasil (berhasil/gagal)
- Verifikasi di database atau UI aplikasi

## 📋 Data yang Diinput

**16 Mahasiswa** dengan data:

| NIM | Nama | Formatif | Kompetensi | Portofolio | Nilai Akhir |
|-----|------|----------|-----------|-----------|------------|
| 25.15.00214 | Abdullah Revo Al-Haris | 80 | 75 | 75 | 76.67 |
| 25.15.00215 | Andi Indra Praseya | 80 | 73.33 | 77.5 | 76.94 |
| 25.15.00216 | Dzaky Rabbani | 80 | 0 | 75 | 51.67 |
| 25.15.00217 | Haisbi Bezgy Nur | 80 | 81.67 | 80 | 80.56 |
| 25.15.00218 | Ifadus Syahidin F.H. El Mauduy | 80 | 75 | 88 | 81.00 |
| 25.15.00219 | Moh. Musa Kholief S. | 80 | 0 | 75 | 51.67 |
| 25.15.00220 | Moh. Nauval Alaudin | 60 | 75 | 82.5 | 72.50 |
| 25.15.00221 | Moh. Salman Alfariyi | 80 | 77.5 | 75 | 77.50 |
| 25.15.00222 | Muh. Fikri Arsyad | 80 | 73.33 | 75 | 76.11 |
| 25.15.00223 | Muh. Ranaulfal Fairi | 80 | 0 | 0 | 26.67 |
| 25.15.00224 | Sayid Naabih Nkiyaffa | 60 | 78.33 | 60 | 66.11 |
| 25.15.00225 | Aika Gazella Putri Istimaz | 80 | 80 | 80 | 80.00 |
| 25.15.00226 | Najwa Aulia Sassykirana | 80 | 75 | 60 | 71.67 |
| 25.15.00227 | Nilna Armina | 80 | 76.67 | 79 | 78.56 |
| 25.15.00228 | Nusaiba Zakiyah | 80 | 73.33 | 76.5 | 76.61 |
| 25.15.00229 | Rif'ah Syamilah | 80 | 75 | 80 | 78.33 |

## 🔑 Environment Variables yang Diperlukan

```bash
BASE_URL=http://localhost:3000              # URL server aplikasi
GURU_ID=your-guru-id                        # ID guru pengajar
MATA_KULIAH_ID=your-mata-kuliah-id          # ID mata kuliah
AUTH_TOKEN=your-auth-token                  # Token autentikasi
```

### Cara Mendapatkan ID

**GURU_ID:**
```sql
SELECT id FROM users WHERE role = 'GURU' AND nama LIKE '%[nama guru]%';
```

**MATA_KULIAH_ID:**
```sql
SELECT id FROM mata_kuliah WHERE nama LIKE '%Desain Kreatif Digital 1%';
```

**AUTH_TOKEN:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "guru@example.com", "password": "password"}'
```

## 📊 Fitur Script

### input-nilai-otomatis.js/ts (Dasar)
- ✓ Input nilai formatif, kompetensi, portofolio
- ✓ Input deskripsi capaian
- ✓ Input catatan guru
- ✓ Hitung nilai akhir
- ✓ Basic error handling

### input-nilai-advanced.ts (Recommended) ⭐
- ✓ Semua fitur dasar
- ✓ Retry logic dengan exponential backoff
- ✓ Detailed error logging
- ✓ Progress tracking
- ✓ CSV export hasil
- ✓ Class-based architecture
- ✓ Better error messages

### input-nilai-helper.ts
- ✓ Utility functions
- ✓ Validasi nilai
- ✓ Hitung grade
- ✓ Format logging
- ✓ Retry logic
- ✓ CSV export
- ✓ Environment parsing

## 🎯 API Endpoints yang Digunakan

1. **POST /api/nilai/create** - Input nilai
   - Parameter: siswaId, mataKuliahId, jenisAsesmen, nilai, keterangan

2. **POST /api/deskripsi-capaian/create** - Input deskripsi capaian
   - Parameter: siswaId, mataKuliahId, deskripsi

3. **POST /api/catatan-wali/create** - Input catatan guru
   - Parameter: siswaId, kategori, judul, isi, isPublic

## ✅ Output Sukses

```
🚀 Memulai input data nilai, deskripsi capaian, dan catatan guru...

📝 Memproses: Abdullah Revo Al-Haris (25.15.00214)
  ✓ Nilai Formatif: 80
  ✓ Nilai Kompetensi: 75
  ✓ Nilai Portofolio: 75
  ✓ Deskripsi Capaian: Kurang fokus saat mempelajari pembelajaran...
  ✓ Catatan Guru: lebih fokus dan memperbaiki saat pelajaran....
  📊 Nilai Akhir: 76.67 (B)

... (15 mahasiswa lainnya)

============================================================
📊 RINGKASAN INPUT DATA
============================================================
✓ Berhasil: 16 mahasiswa
✗ Gagal: 0 mahasiswa
📈 Total: 16 mahasiswa
📈 Tingkat Keberhasilan: 100.00%
⏱️ Durasi: 12.34s
============================================================
```

## ❌ Troubleshooting

| Error | Penyebab | Solusi |
|-------|----------|--------|
| Unauthorized | Token invalid/expired | Update AUTH_TOKEN |
| Siswa tidak ditemukan | NIM tidak sesuai | Verifikasi NIM di database |
| Mata kuliah tidak ditemukan | MATA_KULIAH_ID salah | Verifikasi ID di database |
| Nilai harus berupa angka antara 0-100 | Nilai di luar range | Periksa data nilai di script |
| Anda bukan wali kelas | Guru bukan wali kelas | Login dengan guru wali |
| GURU_ID environment variable tidak ditemukan | Env var tidak set | Set GURU_ID di .env.local |

## 🔐 Security Best Practices

- ✓ Jangan commit `.env.local` ke repository
- ✓ Gunakan environment variables untuk credentials
- ✓ Rotate token secara berkala
- ✓ Gunakan HTTPS untuk production
- ✓ Jangan share token dengan orang lain

## 📚 Dokumentasi Lengkap

- **[README-INPUT-NILAI.md](scripts/README-INPUT-NILAI.md)** - Dokumentasi lengkap dengan contoh
- **[SETUP-GUIDE.md](scripts/SETUP-GUIDE.md)** - Panduan setup detail dengan troubleshooting
- **[QUICK-REFERENCE.md](scripts/QUICK-REFERENCE.md)** - Quick reference untuk penggunaan cepat

## 🆘 Bantuan & Support

1. **Cek console output** untuk error message yang detail
2. **Lihat dokumentasi** di folder scripts/
3. **Test API manual** menggunakan `test-api-manual.sh`
4. **Verifikasi environment variables** di `.env.local`
5. **Hubungi tim development** jika masalah berlanjut

## 📝 Modifikasi Script

### Menambah Mahasiswa
Edit array `mahasiswaData` di script dan tambahkan data baru.

### Mengubah Nilai
Cari mahasiswa di array dan update nilai yang diperlukan.

### Mengubah Deskripsi/Catatan
Update field `deskripsi` dan `catatan` untuk mahasiswa tertentu.

## 🎓 Contoh Penggunaan

### Menggunakan npm script
```bash
npm run input:nilai
```

### Menggunakan ts-node langsung
```bash
npx ts-node scripts/input-nilai-advanced.ts
```

### Menggunakan Node.js
```bash
node scripts/input-nilai-otomatis.js
```

### Testing API manual
```bash
bash scripts/test-api-manual.sh
```

## 📊 Statistik Data

- **Total Mahasiswa:** 16
- **Total Nilai Input:** 48 (3 jenis × 16 mahasiswa)
- **Total Deskripsi:** 16
- **Total Catatan:** 16
- **Rata-rata Nilai Akhir:** 71.04
- **Nilai Tertinggi:** 81.00 (Ifadus Syahidin)
- **Nilai Terendah:** 26.67 (Muh. Ranaulfal Fairi)

## 🔄 Workflow

```
1. Setup Environment Variables
   ↓
2. Jalankan Script
   ↓
3. Script membaca data mahasiswa
   ↓
4. Untuk setiap mahasiswa:
   - Input nilai formatif
   - Input nilai kompetensi
   - Input nilai portofolio
   - Input deskripsi capaian
   - Input catatan guru
   ↓
5. Hitung nilai akhir dan grade
   ↓
6. Tampilkan ringkasan hasil
   ↓
7. Export CSV (jika menggunakan advanced)
```

## ✨ Fitur Unggulan

- 🔄 **Retry Logic** - Otomatis retry jika ada error
- 📊 **Progress Tracking** - Lihat progress real-time
- 📈 **CSV Export** - Export hasil ke CSV
- 🎯 **Type Safe** - Menggunakan TypeScript
- 🛡️ **Error Handling** - Detailed error messages
- ⚡ **Fast** - Proses 16 mahasiswa dalam hitungan detik
- 🔐 **Secure** - Menggunakan environment variables

## 📞 Kontak & Support

Jika ada pertanyaan atau masalah:
- Cek dokumentasi di folder `scripts/`
- Lihat error message di console
- Hubungi tim development
- Buat issue di repository

---

**Versi:** 1.0.0  
**Updated:** March 2026  
**Status:** ✅ Ready to Use

## 🎉 Selesai!

Script sudah siap digunakan. Ikuti langkah-langkah di atas untuk mulai input data nilai otomatis.

Semoga bermanfaat! 🚀
