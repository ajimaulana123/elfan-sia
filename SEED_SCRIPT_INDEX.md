# 📑 Index: Seed Script untuk Input Data Nilai Dwi Wulan 1

## 🎯 Tujuan
Seed script otomatis untuk memasukkan data nilai, deskripsi capaian, dan catatan guru untuk 16 mahasiswa di 3 mata kuliah pada Dwi Wulan 1 **langsung ke database**.

---

## 📚 Dokumentasi (Pilih Sesuai Kebutuhan)

### 🚀 Ingin Langsung Jalankan?
**Baca:** `QUICK_START_SEED.md` atau `RUN_SEED_SCRIPT.txt`

Isi:
- Perintah untuk menjalankan script
- Prasyarat checklist
- Expected output
- Troubleshooting cepat

**Waktu baca:** 2-3 menit

---

### 📖 Ingin Tahu Detail Implementasi?
**Baca:** `SEED_SCRIPT_SUMMARY.md` atau `IMPLEMENTATION_COMPLETE.md`

Isi:
- Apa yang telah dibuat
- Data yang diinputkan
- Fitur script
- Verifikasi data
- Catatan penting

**Waktu baca:** 5-10 menit

---

### 🔧 Ada Masalah atau Error?
**Baca:** `SEED_SCRIPT_GUIDE.md`

Isi:
- Cara menjalankan script
- Prasyarat lengkap
- Troubleshooting detail
- Verifikasi data dengan SQL
- Struktur data
- Tips dan best practices

**Waktu baca:** 10-15 menit

---

### ✅ Ingin Verifikasi Selesai?
**Baca:** `TASK_COMPLETED.md`

Isi:
- Status task
- Deliverables
- Data yang diinputkan
- Cara menggunakan
- Verifikasi data
- Fitur script

**Waktu baca:** 5 menit

---

## 📂 File yang Dibuat

### Script
- `scripts/seed-nilai-dwi-wulan-1.ts` - Script utama (TypeScript)

### Dokumentasi
- `QUICK_START_SEED.md` - Panduan cepat ⭐ BACA INI DULU
- `RUN_SEED_SCRIPT.txt` - Visual guide
- `SEED_SCRIPT_GUIDE.md` - Dokumentasi lengkap
- `SEED_SCRIPT_SUMMARY.md` - Ringkasan detail
- `IMPLEMENTATION_COMPLETE.md` - Informasi lengkap
- `TASK_COMPLETED.md` - Status task
- `SEED_SCRIPT_INDEX.md` - File ini

### Konfigurasi
- `package.json` - Ditambah npm script command

---

## 🚀 Quick Start (3 Langkah)

### Step 1: Buka Terminal
```bash
cd /path/to/project
```

### Step 2: Jalankan Script
```bash
npm run seed:nilai:dwi-wulan-1
```

### Step 3: Tunggu Selesai
```
✅ Total Berhasil: 48
❌ Total Gagal: 0
```

---

## 📊 Data yang Diinputkan

- **Mata Kuliah:** 3 (Desain Kreatif Digital, UI/UX Design 1, Desain Kreatif AI)
- **Mahasiswa:** 16 (NIM 25.15.00214 - 25.15.00229)
- **Nilai:** 144 (Formatif, Kompetensi, Portofolio)
- **Deskripsi Capaian:** 48
- **Total Record:** 192

---

## ✨ Fitur Script

✅ Upsert (update jika ada, create jika tidak ada)
✅ Error handling yang robust
✅ Progress reporting yang detail
✅ Aman dijalankan berkali-kali
✅ Koneksi otomatis ke Dwi Wulan 1
✅ Logging detail

---

## 🔍 Verifikasi Data

### Cek Nilai
```sql
SELECT COUNT(*) FROM nilai 
WHERE mataKuliahId IN (
  SELECT id FROM mata_kuliah 
  WHERE nama IN ('Desain Kreatif Digital', 'UI/UX Design 1', 'Desain Kreatif AI')
);
-- Hasil: 144
```

### Cek Deskripsi
```sql
SELECT COUNT(*) FROM deskripsi_capaian 
WHERE mataKuliahId IN (
  SELECT id FROM mata_kuliah 
  WHERE nama IN ('Desain Kreatif Digital', 'UI/UX Design 1', 'Desain Kreatif AI')
);
-- Hasil: 48
```

---

## ⚠️ Prasyarat

Sebelum menjalankan script, pastikan:
- [ ] Database terhubung dengan benar
- [ ] Ketiga mata kuliah sudah ada di database
- [ ] Guru pengampu sudah terdaftar untuk ketiga mata kuliah
- [ ] Semua 16 mahasiswa sudah terdaftar dengan NIM yang sesuai
- [ ] Dwi Wulan 1 sudah dibuat di database

---

## 🛠️ Troubleshooting Cepat

| Error | Solusi |
|-------|--------|
| "Mata kuliah tidak ditemukan" | Cek nama mata kuliah di database |
| "Guru pengampu tidak ditemukan" | Pastikan guru sudah di-assign ke mata kuliah |
| "Dwi Wulan 1 tidak ditemukan" | Buat Dwi Wulan 1 di database |
| "Siswa tidak ditemukan" | Script akan skip siswa yang tidak ada |

Untuk troubleshooting lebih detail, lihat `SEED_SCRIPT_GUIDE.md`

---

## 📞 Bantuan

1. **Ingin langsung jalankan?**
   → `QUICK_START_SEED.md`

2. **Ada error?**
   → `SEED_SCRIPT_GUIDE.md` (Troubleshooting)

3. **Ingin tahu detail?**
   → `SEED_SCRIPT_SUMMARY.md` atau `IMPLEMENTATION_COMPLETE.md`

4. **Ingin modifikasi script?**
   → `SEED_SCRIPT_GUIDE.md` (Struktur Data)

---

## 🎉 Siap?

Jalankan script dengan:
```bash
npm run seed:nilai:dwi-wulan-1
```

Baca panduan cepat: `QUICK_START_SEED.md`

---

**Status:** ✅ SELESAI DAN SIAP DIGUNAKAN
**Dibuat:** 13 Maret 2026
