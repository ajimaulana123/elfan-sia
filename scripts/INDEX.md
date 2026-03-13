# 📑 Index - Script Input Nilai Otomatis

Panduan navigasi untuk semua file yang tersedia.

## 🎯 Mulai dari Sini

1. **[QUICK-REFERENCE.md](./QUICK-REFERENCE.md)** ⭐ - Mulai di sini untuk quick start
2. **[SETUP-GUIDE.md](./SETUP-GUIDE.md)** - Panduan setup lengkap
3. **[CHECKLIST.md](./CHECKLIST.md)** - Verifikasi persiapan sebelum eksekusi

## 📚 Dokumentasi

### Panduan Lengkap
- **[README-INPUT-NILAI.md](./README-INPUT-NILAI.md)** - Dokumentasi lengkap dengan contoh
- **[SETUP-GUIDE.md](./SETUP-GUIDE.md)** - Panduan setup detail dengan troubleshooting
- **[QUICK-REFERENCE.md](./QUICK-REFERENCE.md)** - Quick reference untuk penggunaan cepat

### Checklist & Verifikasi
- **[CHECKLIST.md](./CHECKLIST.md)** - Pre-execution checklist
- **[INDEX.md](./INDEX.md)** - File ini (navigasi)

## 💻 Script Files

### Script Utama (Pilih Salah Satu)

| File | Tipe | Deskripsi | Rekomendasi |
|------|------|-----------|------------|
| **input-nilai-otomatis.js** | JavaScript | Script dasar | Untuk quick setup |
| **input-nilai-otomatis.ts** | TypeScript | Script dasar | Untuk development |
| **input-nilai-advanced.ts** | TypeScript | Dengan retry & error handling | ⭐ **RECOMMENDED** |

### Helper & Utilities
- **input-nilai-helper.ts** - Helper functions untuk validasi dan formatting
- **test-api-manual.sh** - Script bash untuk testing API manual

### Konfigurasi
- **.env.example** - Template environment variables

## 🚀 Workflow

### 1. Persiapan (5 menit)
```
1. Baca QUICK-REFERENCE.md
2. Setup environment variables (.env.local)
3. Verifikasi GURU_ID, MATA_KULIAH_ID, AUTH_TOKEN
```

### 2. Testing (5 menit)
```
1. Jalankan test-api-manual.sh
2. Verifikasi API response
3. Cek tidak ada error
```

### 3. Eksekusi (2 menit)
```
1. Jalankan script: npm run input:nilai
2. Monitor console output
3. Verifikasi ringkasan hasil
```

### 4. Verifikasi (5 menit)
```
1. Cek database
2. Cek UI aplikasi
3. Verifikasi data integrity
```

## 📋 Daftar File Lengkap

### Dokumentasi (5 files)
```
scripts/
├── README-INPUT-NILAI.md      # Dokumentasi lengkap
├── SETUP-GUIDE.md             # Panduan setup detail
├── QUICK-REFERENCE.md         # Quick reference
├── CHECKLIST.md               # Pre-execution checklist
└── INDEX.md                   # File ini
```

### Script (4 files)
```
scripts/
├── input-nilai-otomatis.js    # Script JavaScript
├── input-nilai-otomatis.ts    # Script TypeScript
├── input-nilai-advanced.ts    # Script Advanced (recommended)
├── input-nilai-helper.ts      # Helper functions
└── test-api-manual.sh         # Testing script
```

### Konfigurasi (1 file)
```
scripts/
└── .env.example               # Template env vars
```

### Root (1 file)
```
SCRIPT-INPUT-NILAI-SUMMARY.md  # Ringkasan lengkap
```

## 🎯 Panduan Berdasarkan Kebutuhan

### Saya ingin quick start
→ Baca [QUICK-REFERENCE.md](./QUICK-REFERENCE.md)

### Saya ingin setup lengkap
→ Baca [SETUP-GUIDE.md](./SETUP-GUIDE.md)

### Saya ingin dokumentasi lengkap
→ Baca [README-INPUT-NILAI.md](./README-INPUT-NILAI.md)

### Saya ingin verifikasi persiapan
→ Gunakan [CHECKLIST.md](./CHECKLIST.md)

### Saya ingin test API manual
→ Jalankan `bash scripts/test-api-manual.sh`

### Saya ingin ringkasan lengkap
→ Baca [../SCRIPT-INPUT-NILAI-SUMMARY.md](../SCRIPT-INPUT-NILAI-SUMMARY.md)

## 🔑 Environment Variables

Diperlukan di `.env.local`:

```bash
BASE_URL=http://localhost:3000              # URL server
GURU_ID=your-guru-id                        # ID guru
MATA_KULIAH_ID=your-mata-kuliah-id          # ID mata kuliah
AUTH_TOKEN=your-auth-token                  # Token autentikasi
```

Lihat [SETUP-GUIDE.md](./SETUP-GUIDE.md) untuk cara mendapatkan ID.

## 🚀 Cara Menjalankan Script

### Menggunakan npm script (Recommended)
```bash
npm run input:nilai
```

### Menggunakan ts-node
```bash
npx ts-node scripts/input-nilai-advanced.ts
```

### Menggunakan Node.js
```bash
node scripts/input-nilai-otomatis.js
```

## 📊 Data Input

**16 Mahasiswa** dengan:
- Nilai Formatif
- Nilai Kompetensi
- Nilai Portofolio
- Deskripsi Capaian
- Catatan Guru

Lihat [QUICK-REFERENCE.md](./QUICK-REFERENCE.md) untuk daftar lengkap.

## ✅ Success Criteria

Script berhasil jika:
- ✅ Semua 16 mahasiswa berhasil diproses
- ✅ Tidak ada error
- ✅ Data muncul di database
- ✅ Data muncul di UI

## 🆘 Bantuan

### Jika ada error
1. Cek console output untuk error message
2. Lihat [SETUP-GUIDE.md](./SETUP-GUIDE.md) bagian Troubleshooting
3. Verifikasi environment variables
4. Jalankan test-api-manual.sh

### Jika ada pertanyaan
1. Baca dokumentasi yang relevan
2. Cek QUICK-REFERENCE.md
3. Hubungi tim development

## 📞 Support

- 📖 Dokumentasi: Lihat file .md di folder ini
- 🧪 Testing: Jalankan test-api-manual.sh
- 🆘 Bantuan: Hubungi tim development

## 🎓 Rekomendasi Urutan Baca

### Untuk Pemula
1. [QUICK-REFERENCE.md](./QUICK-REFERENCE.md) - 5 menit
2. [SETUP-GUIDE.md](./SETUP-GUIDE.md) - 10 menit
3. [CHECKLIST.md](./CHECKLIST.md) - 5 menit
4. Jalankan script

### Untuk Advanced User
1. [QUICK-REFERENCE.md](./QUICK-REFERENCE.md) - 2 menit
2. [input-nilai-advanced.ts](./input-nilai-advanced.ts) - Review code
3. [input-nilai-helper.ts](./input-nilai-helper.ts) - Review helper
4. Jalankan script

### Untuk Troubleshooting
1. [SETUP-GUIDE.md](./SETUP-GUIDE.md) - Bagian Troubleshooting
2. [QUICK-REFERENCE.md](./QUICK-REFERENCE.md) - Bagian Error Handling
3. [test-api-manual.sh](./test-api-manual.sh) - Test API
4. Hubungi tim development

## 📈 Statistik

- **Total Files:** 11
- **Documentation Files:** 5
- **Script Files:** 4
- **Config Files:** 1
- **Summary Files:** 1

## 🔄 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | March 2026 | Initial release |

## 📝 Last Updated

**March 2026**

---

## 🎉 Siap Mulai?

1. Baca [QUICK-REFERENCE.md](./QUICK-REFERENCE.md)
2. Setup environment variables
3. Jalankan script
4. Verifikasi hasil

Semoga sukses! 🚀
