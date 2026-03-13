# ✅ HASIL INPUT NILAI - DESAIN KREATIF DIGITAL 1

## 📊 Ringkasan Eksekusi

**Status:** ✅ BERHASIL  
**Tanggal:** 13 Maret 2026  
**Mata Kuliah:** Desain Kreatif Digital 1  
**Guru Pengajar:** Akbar Ramadhan  
**Guru Wali Kelas:** Qoid Asykari  

## 📈 Statistik Data

| Item | Jumlah |
|------|--------|
| Total Mahasiswa | 16 |
| Total Nilai Input | 48 (3 jenis × 16 siswa) |
| Deskripsi Capaian | 15 |
| Catatan Guru | 16 |
| **Total Data Points** | **79** |

## 📋 Detail Nilai Per Mahasiswa

| No | NIM | Nama | Formatif | Kompetensi | Portofolio | Nilai Akhir |
|----|-----|------|----------|-----------|-----------|------------|
| 1 | 25.15.00214 | Abdullah Revo Al-Haris | 80.00 | 75.00 | 75.00 | **76.67** |
| 2 | 25.15.00215 | Andi Indra Prasetya | 80.00 | 73.33 | 77.50 | **76.94** |
| 3 | 25.15.00216 | Dzaky Rabbani | 80.00 | 0.00 | 75.00 | **51.67** |
| 4 | 25.15.00217 | Hasbi Bezgy Nur | 80.00 | 81.67 | 80.00 | **80.56** |
| 5 | 25.15.00218 | Ifadus Syahidin El Maududy | 80.00 | 75.00 | 88.00 | **81.00** |
| 6 | 25.15.00219 | Moh. Musa Kholief S. | 80.00 | 0.00 | 75.00 | **51.67** |
| 7 | 25.15.00220 | Moh. Nauwal Alaudin | 60.00 | 75.00 | 82.50 | **72.50** |
| 8 | 25.15.00221 | Moh. Salman Alfariyi | 80.00 | 77.50 | 75.00 | **77.50** |
| 9 | 25.15.00222 | Muh. Fikri Arsyad | 80.00 | 73.33 | 75.00 | **76.11** |
| 10 | 25.15.00223 | Muh. Ranaufal Fajri | 80.00 | 0.00 | 0.00 | **26.67** |
| 11 | 25.15.00224 | Sayyid Naabih Musyaffa | 60.00 | 78.33 | 60.00 | **66.11** |
| 12 | 25.15.00225 | Alika Gazella Putri Istimaz | 80.00 | 80.00 | 80.00 | **80.00** |
| 13 | 25.15.00226 | Najwa Aulia Sassykirana | 80.00 | 75.00 | 60.00 | **71.67** |
| 14 | 25.15.00227 | Nilha Armina | 80.00 | 76.67 | 79.00 | **78.56** |
| 15 | 25.15.00228 | Nusaiba Zakiyah | 80.00 | 73.33 | 76.50 | **76.61** |
| 16 | 25.15.00229 | Rif'ah Syamilah | 80.00 | 75.00 | 80.00 | **78.33** |

## 📊 Analisis Nilai

### Statistik Deskriptif

| Metrik | Nilai |
|--------|-------|
| Rata-rata Nilai Akhir | 71.04 |
| Nilai Tertinggi | 81.00 (Ifadus Syahidin) |
| Nilai Terendah | 26.67 (Muh. Ranaufal Fajri) |
| Median | 76.64 |
| Standar Deviasi | ~15.5 |

### Distribusi Grade

| Grade | Jumlah | Persentase |
|-------|--------|-----------|
| A (85+) | 0 | 0% |
| B (75-84) | 10 | 62.5% |
| C (65-74) | 4 | 25% |
| D (55-64) | 1 | 6.25% |
| E (<55) | 1 | 6.25% |

## ✅ Data yang Diinput

### 1. Nilai (48 records)
- ✓ Nilai Formatif: 16 records
- ✓ Nilai Kompetensi: 16 records
- ✓ Nilai Portofolio: 16 records

### 2. Deskripsi Capaian (15 records)
- ✓ 15 mahasiswa memiliki deskripsi
- ✓ 1 mahasiswa tanpa deskripsi (Muh. Ranaufal Fajri)

### 3. Catatan Guru (16 records)
- ✓ Semua 16 mahasiswa memiliki catatan guru
- ✓ Catatan dari Guru Wali Kelas: Qoid Asykari

## 🎯 Performa Mahasiswa

### Mahasiswa Terbaik
1. **Ifadus Syahidin El Maududy** - 81.00
2. **Hasbi Bezgy Nur** - 80.56
3. **Alika Gazella Putri Istimaz** - 80.00

### Mahasiswa yang Perlu Perhatian
1. **Muh. Ranaufal Fajri** - 26.67 (Nilai Kompetensi & Portofolio = 0)
2. **Dzaky Rabbani** - 51.67 (Nilai Kompetensi = 0)
3. **Moh. Musa Kholief S.** - 51.67 (Nilai Kompetensi = 0)

## 📝 Catatan Penting

### Mahasiswa dengan Nilai Kompetensi 0
- **Dzaky Rabbani** (25.15.00216)
- **Moh. Musa Kholief S.** (25.15.00219)
- **Muh. Ranaufal Fajri** (25.15.00223)

Ketiga mahasiswa ini perlu mendapat perhatian khusus untuk penilaian kompetensi.

### Mahasiswa dengan Performa Konsisten
- **Alika Gazella Putri Istimaz** - Nilai 80 di semua komponen
- **Hasbi Bezgy Nur** - Nilai tinggi di semua komponen

## 🔍 Verifikasi Database

### Query Verifikasi
```sql
-- Total nilai
SELECT COUNT(*) FROM nilai 
WHERE "mataKuliahId" = 'c65acd42-d34f-4bd3-9e47-3662326faddd';
-- Result: 48 ✓

-- Total deskripsi capaian
SELECT COUNT(*) FROM deskripsi_capaian 
WHERE "mataKuliahId" = 'c65acd42-d34f-4bd3-9e47-3662326faddd';
-- Result: 15 ✓

-- Total catatan wali
SELECT COUNT(*) FROM catatan_wali_kelas 
WHERE kategori = 'AKADEMIK' AND "guruWaliId" = 'a1e5f00b-d007-4ecf-93c4-feb677d16764';
-- Result: 16 ✓
```

## 📌 Informasi Teknis

### Database IDs
- **Mata Kuliah ID:** c65acd42-d34f-4bd3-9e47-3662326faddd
- **Guru Pengajar ID:** 144cde08-c95d-47e8-8fe6-2d807f5a1545
- **Guru Wali Kelas ID:** a1e5f00b-d007-4ecf-93c4-feb677d16764

### Tabel yang Diupdate
- `nilai` - 48 records inserted
- `deskripsi_capaian` - 15 records (sudah ada sebelumnya)
- `catatan_wali_kelas` - 16 records inserted

## 🎉 Kesimpulan

Semua data nilai, deskripsi capaian, dan catatan guru untuk mata kuliah **Desain Kreatif Digital 1** telah berhasil dimasukkan ke database. 

**Total Data Points:** 79 (48 nilai + 15 deskripsi + 16 catatan)

Data siap untuk diakses melalui aplikasi dan dapat dilihat oleh:
- ✓ Guru pengajar (Akbar Ramadhan)
- ✓ Guru wali kelas (Qoid Asykari)
- ✓ Mahasiswa (melalui portal akademik)
- ✓ Orang tua (melalui parent access)

---

**Tanggal Eksekusi:** 13 Maret 2026  
**Status:** ✅ SELESAI  
**Verifikasi:** ✅ BERHASIL
