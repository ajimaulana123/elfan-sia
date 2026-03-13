# Panduan Menggunakan Seed Script untuk Input Data Nilai Dwi Wulan 1

## Deskripsi

Script `seed-nilai-dwi-wulan-1.ts` adalah tool otomatis untuk memasukkan data nilai, deskripsi capaian, dan catatan guru untuk 16 mahasiswa di 3 mata kuliah pada Dwi Wulan 1.

**Mata Kuliah yang Diproses:**
1. Desain Kreatif Digital
2. UI/UX Design 1
3. Desain Kreatif AI

**Data yang Diinputkan per Siswa:**
- Nilai Formatif
- Nilai Kompetensi
- Nilai Portofolio
- Deskripsi Kompetensi
- Catatan Guru

## Prasyarat

1. Database sudah terhubung dengan benar
2. Ketiga mata kuliah sudah ada di database
3. Guru pengampu sudah terdaftar untuk ketiga mata kuliah
4. Semua 16 mahasiswa sudah terdaftar dengan NIM yang sesuai
5. Dwi Wulan 1 sudah dibuat di database

## Cara Menjalankan Script

### Opsi 1: Menggunakan npm script (Recommended)

```bash
npm run seed:nilai:dwi-wulan-1
```

atau jika menggunakan bun:

```bash
bun run seed:nilai:dwi-wulan-1
```

### Opsi 2: Menggunakan tsx langsung

```bash
npx tsx scripts/seed-nilai-dwi-wulan-1.ts
```

atau dengan bun:

```bash
bun tsx scripts/seed-nilai-dwi-wulan-1.ts
```

## Output Script

Script akan menampilkan progress seperti ini:

```
🚀 Memulai input data nilai Dwi Wulan 1...

============================================================
📚 Memproses: Desain Kreatif Digital
============================================================
✅ Mata kuliah ditemukan: Desain Kreatif Digital (ID: xxx)
✅ Guru ditemukan: Nama Guru
✅ Dwi Wulan ditemukan: Dwi Wulan 1

✅ 25.15.00214 - Abdullah Revo Al-Haris
✅ 25.15.00215 - Andi Indra Praseyta
...

📊 Desain Kreatif Digital:
   ✅ Berhasil: 16
   ❌ Gagal: 0

============================================================
📊 RINGKASAN TOTAL:
✅ Total Berhasil: 48
❌ Total Gagal: 0
============================================================
```

## Apa yang Dilakukan Script

### 1. Untuk Setiap Mata Kuliah:
- Mencari mata kuliah di database
- Mencari guru pengampu
- Mencari Dwi Wulan 1

### 2. Untuk Setiap Siswa:
- Mencari siswa berdasarkan NIM
- Membuat/update 3 record nilai (Formatif, Kompetensi, Portofolio)
- Membuat/update deskripsi capaian
- Menyimpan catatan guru

### 3. Fitur Upsert:
- Jika data sudah ada, akan di-update
- Jika data belum ada, akan dibuat baru
- Ini memungkinkan script dijalankan berkali-kali tanpa duplikasi

## Troubleshooting

### Error: "Mata kuliah tidak ditemukan"
**Solusi:** Pastikan nama mata kuliah di database sesuai dengan:
- Desain Kreatif Digital
- UI/UX Design 1
- Desain Kreatif AI

Jika nama berbeda, edit file `scripts/seed-nilai-dwi-wulan-1.ts` di bagian `mataKuliahData`.

### Error: "Guru pengampu tidak ditemukan"
**Solusi:** Pastikan guru sudah terdaftar dan sudah di-assign ke mata kuliah melalui tabel `pengajaran_mata_kuliah`.

### Error: "Dwi Wulan 1 tidak ditemukan"
**Solusi:** Pastikan Dwi Wulan 1 sudah dibuat di database dengan:
- `dwiWulanKe` = 1
- Terhubung ke semester angkatan tahun ajaran saat ini

### Error: "Siswa tidak ditemukan"
**Solusi:** Pastikan NIM siswa di database sesuai dengan:
```
25.15.00214, 25.15.00215, 25.15.00216, 25.15.00217, 25.15.00218,
25.15.00219, 25.15.00220, 25.15.00221, 25.15.00222, 25.15.00223,
25.15.00224, 25.15.00225, 25.15.00226, 25.15.00227, 25.15.00228,
25.15.00229
```

Jika ada siswa yang tidak ditemukan, script akan skip dan lanjut ke siswa berikutnya.

## Verifikasi Data

Setelah script selesai, verifikasi data dengan:

### 1. Cek Nilai
```sql
SELECT 
  pm.nim,
  mk.nama as mata_kuliah,
  n.jenisAsesmen,
  n.nilai
FROM nilai n
JOIN users u ON n.siswaId = u.id
JOIN profile_mahasiswa pm ON u.id = pm.userId
JOIN mata_kuliah mk ON n.mataKuliahId = mk.id
WHERE mk.nama IN ('Desain Kreatif Digital', 'UI/UX Design 1', 'Desain Kreatif AI')
ORDER BY pm.nim, mk.nama, n.jenisAsesmen;
```

### 2. Cek Deskripsi Capaian
```sql
SELECT 
  pm.nim,
  mk.nama as mata_kuliah,
  dc.deskripsi,
  dc.catatan
FROM deskripsi_capaian dc
JOIN users u ON dc.siswaId = u.id
JOIN profile_mahasiswa pm ON u.id = pm.userId
JOIN mata_kuliah mk ON dc.mataKuliahId = mk.id
WHERE mk.nama IN ('Desain Kreatif Digital', 'UI/UX Design 1', 'Desain Kreatif AI')
ORDER BY pm.nim, mk.nama;
```

## Catatan Penting

1. **Backup Database**: Sebaiknya backup database sebelum menjalankan script
2. **Jalankan Sekali**: Script dirancang untuk dijalankan sekali saja, tapi aman jika dijalankan berkali-kali
3. **Koneksi Database**: Pastikan koneksi database stabil saat menjalankan script
4. **Waktu Eksekusi**: Script akan memproses 48 record (16 siswa × 3 mata kuliah), biasanya selesai dalam 10-30 detik

## Jika Ada Perubahan Data

Jika perlu mengubah data nilai, deskripsi, atau catatan:

1. Edit file `scripts/seed-nilai-dwi-wulan-1.ts`
2. Ubah data di array `nilaiDesainKreatifDigital`, `nilaiUIUXDesign1`, atau `nilaiDesainKreatifAI`
3. Jalankan script lagi dengan `npm run seed:nilai:dwi-wulan-1`
4. Script akan otomatis update data yang sudah ada

## Struktur Data dalam Script

```typescript
// Format data untuk setiap siswa
{
  nim: '25.15.00214',
  nama: 'Abdullah Revo Al-Haris',
  formatif: 70,           // Nilai Formatif (0-100)
  kompetensi: 75,         // Nilai Kompetensi (0-100)
  portofolio: 92.5,       // Nilai Portofolio (0-100)
  deskripsi: '...',       // Deskripsi Kompetensi
  catatan: '...'          // Catatan Guru
}
```

## Support

Jika ada masalah atau pertanyaan, silakan:
1. Cek log output script
2. Verifikasi data di database
3. Pastikan semua prasyarat terpenuhi
4. Jalankan script lagi jika ada error sementara
