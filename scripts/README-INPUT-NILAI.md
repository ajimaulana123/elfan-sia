# Script Input Nilai Otomatis

Script ini digunakan untuk input nilai otomatis, deskripsi capaian, dan catatan guru untuk mata kuliah **Desain Kreatif Digital 1**.

## 📋 Data yang Diinput

Script ini akan menginput data untuk 16 mahasiswa dengan informasi:
- **Nilai Formatif** - Nilai penilaian formatif
- **Nilai Kompetensi** - Nilai penilaian kompetensi
- **Nilai Portofolio** - Nilai penilaian portofolio
- **Deskripsi Capaian** - Deskripsi pencapaian kompetensi mahasiswa
- **Catatan Guru** - Catatan dan feedback dari guru

## 🚀 Cara Penggunaan

### Prasyarat
- Node.js v16+ atau TypeScript
- Server aplikasi berjalan di `http://localhost:3000` (atau sesuaikan URL)
- Token autentikasi yang valid

### Langkah-langkah

#### 1. Konfigurasi Environment Variables

Buat file `.env.local` di root project atau set environment variables:

```bash
# .env.local
BASE_URL=http://localhost:3000
GURU_ID=your-guru-id
MATA_KULIAH_ID=your-mata-kuliah-id
AUTH_TOKEN=your-auth-token
```

#### 2. Jalankan Script

**Menggunakan Node.js (JavaScript):**
```bash
node scripts/input-nilai-otomatis.js
```

**Menggunakan TypeScript:**
```bash
npx ts-node scripts/input-nilai-otomatis.ts
```

**Atau dengan npm script (jika sudah dikonfigurasi di package.json):**
```bash
npm run input-nilai
```

### 3. Verifikasi Hasil

Script akan menampilkan output seperti:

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

## 📊 Data Mahasiswa

| No | NIM | Nama | Formatif | Kompetensi | Portofolio | Nilai Akhir |
|----|-----|------|----------|-----------|-----------|------------|
| 1 | 25.15.00214 | Abdullah Revo Al-Haris | 80 | 75 | 75 | 76.67 |
| 2 | 25.15.00215 | Andi Indra Praseya | 80 | 73.33 | 77.5 | 76.94 |
| 3 | 25.15.00216 | Dzaky Rabbani | 80 | 0 | 75 | 51.67 |
| 4 | 25.15.00217 | Haisbi Bezgy Nur | 80 | 81.67 | 80 | 80.56 |
| 5 | 25.15.00218 | Ifadus Syahidin F.H. El Mauduy | 80 | 75 | 88 | 81.00 |
| 6 | 25.15.00219 | Moh. Musa Kholief S. | 80 | 0 | 75 | 51.67 |
| 7 | 25.15.00220 | Moh. Nauval Alaudin | 60 | 75 | 82.5 | 72.50 |
| 8 | 25.15.00221 | Moh. Salman Alfariyi | 80 | 77.5 | 75 | 77.50 |
| 9 | 25.15.00222 | Muh. Fikri Arsyad | 80 | 73.33 | 75 | 76.11 |
| 10 | 25.15.00223 | Muh. Ranaulfal Fairi | 80 | 0 | 0 | 26.67 |
| 11 | 25.15.00224 | Sayid Naabih Nkiyaffa | 60 | 78.33 | 60 | 66.11 |
| 12 | 25.15.00225 | Aika Gazella Putri Istimaz | 80 | 80 | 80 | 80.00 |
| 13 | 25.15.00226 | Najwa Aulia Sassykirana | 80 | 75 | 60 | 71.67 |
| 14 | 25.15.00227 | Nilna Armina | 80 | 76.67 | 79 | 78.56 |
| 15 | 25.15.00228 | Nusaiba Zakiyah | 80 | 73.33 | 76.5 | 76.61 |
| 16 | 25.15.00229 | Rif'ah Syamilah | 80 | 75 | 80 | 78.33 |

## ⚙️ Konfigurasi

### Environment Variables

| Variable | Deskripsi | Contoh |
|----------|-----------|--------|
| `BASE_URL` | URL server aplikasi | `http://localhost:3000` |
| `GURU_ID` | ID guru yang mengajar | `guru-uuid-here` |
| `MATA_KULIAH_ID` | ID mata kuliah | `mata-kuliah-uuid-here` |
| `AUTH_TOKEN` | Token autentikasi | `Bearer token-here` |

### Cara Mendapatkan ID

1. **GURU_ID**: Login sebagai guru, lihat di profil atau database
2. **MATA_KULIAH_ID**: Lihat di halaman manajemen mata kuliah atau database
3. **AUTH_TOKEN**: Dapatkan dari login API atau session

## 🔧 Troubleshooting

### Error: "Unauthorized"
- Pastikan `AUTH_TOKEN` valid dan belum expired
- Periksa role user (harus GURU atau ADMIN)

### Error: "Siswa tidak ditemukan"
- Pastikan NIM mahasiswa sesuai dengan ID di database
- Verifikasi bahwa mahasiswa sudah terdaftar di sistem

### Error: "Mata kuliah tidak ditemukan"
- Pastikan `MATA_KULIAH_ID` benar
- Verifikasi mata kuliah sudah dibuat di sistem

### Error: "Nilai harus berupa angka antara 0-100"
- Pastikan nilai formatif, kompetensi, dan portofolio antara 0-100
- Periksa data di script jika ada nilai yang tidak valid

## 📝 Modifikasi Script

Untuk menambah atau mengubah data mahasiswa, edit array `mahasiswaData` di script:

```typescript
const mahasiswaData: MahasiswaData[] = [
  {
    nim: '25.15.00214',
    nama: 'Abdullah Revo Al-Haris',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 75,
    deskripsi: 'Kurang fokus saat mempelajari pembelajaran',
    catatan: 'lebih fokus dan memperbaiki saat pelajaran.'
  },
  // ... tambah data lainnya
];
```

## 🔐 Keamanan

- Jangan commit file `.env.local` ke repository
- Gunakan environment variables untuk credentials
- Pastikan token autentikasi aman dan tidak dibagikan
- Gunakan HTTPS untuk production

## 📞 Support

Jika ada pertanyaan atau masalah, hubungi tim development atau lihat dokumentasi API di `/api/docs`.
