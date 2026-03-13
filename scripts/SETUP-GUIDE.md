# 📚 Panduan Setup Script Input Nilai Otomatis

## 🎯 Tujuan

Script ini dirancang untuk mengotomatisasi input data nilai, deskripsi capaian, dan catatan guru untuk mata kuliah **Desain Kreatif Digital 1** dengan 16 mahasiswa.

## 📦 File-file yang Tersedia

### 1. **input-nilai-otomatis.js** (Node.js)
- Script dasar menggunakan JavaScript
- Tidak memerlukan TypeScript
- Cocok untuk quick setup

### 2. **input-nilai-otomatis.ts** (TypeScript)
- Script dasar menggunakan TypeScript
- Lebih type-safe
- Cocok untuk development

### 3. **input-nilai-advanced.ts** (TypeScript Advanced)
- Script dengan retry logic dan error handling
- Progress tracking
- CSV export
- Recommended untuk production

### 4. **input-nilai-helper.ts** (Helper Functions)
- Utility functions untuk validasi dan formatting
- Reusable functions
- Helper untuk custom scripts

## 🚀 Quick Start

### Step 1: Setup Environment Variables

Buat file `.env.local` di root project:

```bash
# .env.local
BASE_URL=http://localhost:3000
GURU_ID=your-guru-id
MATA_KULIAH_ID=your-mata-kuliah-id
AUTH_TOKEN=your-auth-token
```

### Step 2: Jalankan Script

**Menggunakan npm script (Recommended):**
```bash
npm run input:nilai
```

**Atau langsung dengan ts-node:**
```bash
npx ts-node scripts/input-nilai-otomatis.ts
```

**Atau menggunakan Node.js:**
```bash
node scripts/input-nilai-otomatis.js
```

## 🔍 Cara Mendapatkan ID yang Diperlukan

### 1. Mendapatkan GURU_ID

**Opsi A: Dari Database**
```sql
SELECT id, nama FROM users WHERE role = 'GURU' AND nama LIKE '%[nama guru]%';
```

**Opsi B: Dari UI**
1. Login sebagai admin
2. Buka halaman manajemen guru
3. Cari guru yang mengajar mata kuliah
4. Copy ID dari URL atau tabel

### 2. Mendapatkan MATA_KULIAH_ID

**Opsi A: Dari Database**
```sql
SELECT id, nama FROM mata_kuliah WHERE nama LIKE '%Desain Kreatif Digital 1%';
```

**Opsi B: Dari UI**
1. Login sebagai admin
2. Buka halaman manajemen mata kuliah
3. Cari "Desain Kreatif Digital 1"
4. Copy ID dari URL atau tabel

### 3. Mendapatkan AUTH_TOKEN

**Opsi A: Dari Login API**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "guru@example.com",
    "password": "password"
  }'
```

Response akan berisi token:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

**Opsi B: Dari Browser DevTools**
1. Login ke aplikasi
2. Buka DevTools (F12)
3. Buka tab Application/Storage
4. Cari localStorage atau cookies
5. Copy token dari sana

## 📊 Data yang Akan Diinput

Script akan menginput data untuk 16 mahasiswa:

| No | NIM | Nama | Formatif | Kompetensi | Portofolio |
|----|-----|------|----------|-----------|-----------|
| 1 | 25.15.00214 | Abdullah Revo Al-Haris | 80 | 75 | 75 |
| 2 | 25.15.00215 | Andi Indra Praseya | 80 | 73.33 | 77.5 |
| 3 | 25.15.00216 | Dzaky Rabbani | 80 | 0 | 75 |
| 4 | 25.15.00217 | Haisbi Bezgy Nur | 80 | 81.67 | 80 |
| 5 | 25.15.00218 | Ifadus Syahidin F.H. El Mauduy | 80 | 75 | 88 |
| 6 | 25.15.00219 | Moh. Musa Kholief S. | 80 | 0 | 75 |
| 7 | 25.15.00220 | Moh. Nauval Alaudin | 60 | 75 | 82.5 |
| 8 | 25.15.00221 | Moh. Salman Alfariyi | 80 | 77.5 | 75 |
| 9 | 25.15.00222 | Muh. Fikri Arsyad | 80 | 73.33 | 75 |
| 10 | 25.15.00223 | Muh. Ranaulfal Fairi | 80 | 0 | 0 |
| 11 | 25.15.00224 | Sayid Naabih Nkiyaffa | 60 | 78.33 | 60 |
| 12 | 25.15.00225 | Aika Gazella Putri Istimaz | 80 | 80 | 80 |
| 13 | 25.15.00226 | Najwa Aulia Sassykirana | 80 | 75 | 60 |
| 14 | 25.15.00227 | Nilna Armina | 80 | 76.67 | 79 |
| 15 | 25.15.00228 | Nusaiba Zakiyah | 80 | 73.33 | 76.5 |
| 16 | 25.15.00229 | Rif'ah Syamilah | 80 | 75 | 80 |

## ✅ Verifikasi Hasil

Setelah script selesai, Anda akan melihat output seperti:

```
🚀 Memulai input data nilai, deskripsi capaian, dan catatan guru...

📝 Memproses: Abdullah Revo Al-Haris (25.15.00214)
  ✓ Nilai Formatif: 80
  ✓ Nilai Kompetensi: 75
  ✓ Nilai Portofolio: 75
  ✓ Deskripsi Capaian: Kurang fokus saat mempelajari pembelajaran...
  ✓ Catatan Guru: lebih fokus dan memperbaiki saat pelajaran....
  📊 Nilai Akhir: 76.67

...

============================================================
📊 RINGKASAN INPUT DATA
============================================================
✓ Berhasil: 16 mahasiswa
✗ Gagal: 0 mahasiswa
📈 Total: 16 mahasiswa
============================================================
```

## 🔧 Troubleshooting

### Error: "Unauthorized"
**Penyebab:** Token tidak valid atau sudah expired
**Solusi:**
1. Dapatkan token baru dari login API
2. Update AUTH_TOKEN di .env.local
3. Pastikan token belum expired

### Error: "Siswa tidak ditemukan"
**Penyebab:** NIM mahasiswa tidak sesuai dengan database
**Solusi:**
1. Verifikasi NIM di database
2. Pastikan mahasiswa sudah terdaftar
3. Update NIM di script jika ada kesalahan

### Error: "Mata kuliah tidak ditemukan"
**Penyebab:** MATA_KULIAH_ID tidak valid
**Solusi:**
1. Verifikasi MATA_KULIAH_ID di database
2. Pastikan mata kuliah sudah dibuat
3. Update MATA_KULIAH_ID di .env.local

### Error: "Nilai harus berupa angka antara 0-100"
**Penyebab:** Nilai di luar range 0-100
**Solusi:**
1. Periksa data nilai di script
2. Pastikan semua nilai valid
3. Update nilai jika ada kesalahan

### Error: "Anda bukan wali kelas"
**Penyebab:** Guru yang login bukan wali kelas
**Solusi:**
1. Login dengan akun guru yang merupakan wali kelas
2. Atau update GURU_ID dengan ID guru wali kelas
3. Pastikan guru sudah di-set sebagai wali kelas di sistem

## 📝 Modifikasi Script

### Menambah Mahasiswa Baru

Edit array `mahasiswaData` di script:

```typescript
const mahasiswaData: MahasiswaData[] = [
  // ... existing data ...
  {
    nim: '25.15.00230',
    nama: 'Nama Mahasiswa Baru',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 75,
    deskripsi: 'Deskripsi capaian',
    catatan: 'Catatan guru'
  }
];
```

### Mengubah Nilai Mahasiswa

Cari mahasiswa di array dan update nilai:

```typescript
{
  nim: '25.15.00214',
  nama: 'Abdullah Revo Al-Haris',
  lk_pr: 'LK',
  kkm: 70,
  formatif: 85,  // Ubah dari 80 ke 85
  kompetensi: 75,
  portofolio: 75,
  deskripsi: 'Deskripsi baru',
  catatan: 'Catatan baru'
}
```

## 🔐 Keamanan

### Best Practices

1. **Jangan commit .env.local**
   ```bash
   # Tambahkan ke .gitignore
   .env.local
   .env.*.local
   ```

2. **Gunakan environment variables**
   ```bash
   export BASE_URL=http://localhost:3000
   export GURU_ID=your-guru-id
   export MATA_KULIAH_ID=your-mata-kuliah-id
   export AUTH_TOKEN=your-auth-token
   ```

3. **Rotate token secara berkala**
   - Jangan gunakan token yang sama untuk jangka panjang
   - Update token setiap kali ada perubahan password

4. **Gunakan HTTPS untuk production**
   ```bash
   BASE_URL=https://your-domain.com
   ```

## 📞 Support

Jika ada pertanyaan atau masalah:

1. Cek dokumentasi API di `/api/docs`
2. Lihat error message di console
3. Hubungi tim development
4. Buat issue di repository

## 📚 Referensi

- [API Documentation](../docs/api.md)
- [Database Schema](../prisma/schema.prisma)
- [Environment Variables](../.env.example)

---

**Last Updated:** March 2026
**Version:** 1.0.0
