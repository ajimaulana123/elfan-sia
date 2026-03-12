# Panduan Import Data Nilai Desain Kreatif AI

## Deskripsi
Script ini mengimport data nilai mata kuliah "Desain Kreatif AI" dari spreadsheet ke database secara otomatis.

## Data yang Diimport
- **Mata Kuliah**: Desain Kreatif AI
- **Jumlah Siswa**: 16 siswa
- **Jenis Asesmen**: 3 tipe (FORMATIF, KOMPETENSI, PORTOFOLIO)
- **Total Record**: 48 nilai (16 siswa × 3 jenis asesmen)

## Cara Menjalankan

### 1. Pastikan Database Sudah Siap
```bash
npm run db:push
```

### 2. Jalankan Script Import
```bash
npm run import:nilai
```

### 3. Output Contoh
```
🚀 Memulai import data nilai Desain Kreatif AI...
✅ Mata kuliah ditemukan: Desain Kreatif AI (ID: xxx-xxx-xxx)
✅ Guru ditemukan: guru@example.com (ID: xxx-xxx-xxx)
✅ Abdul Ilah Revo Al-Haris - FORMATIF: 75
✅ Abdul Ilah Revo Al-Haris - KOMPETENSI: 92.5
✅ Abdul Ilah Revo Al-Haris - PORTOFOLIO: 81.25
...
📊 Hasil Import:
   ✅ Berhasil: 48
   ❌ Gagal: 0
   📝 Total: 48
```

## Fitur Script

✅ **Validasi Data**
- Cek keberadaan mata kuliah
- Cek keberadaan guru
- Cek keberadaan siswa berdasarkan NIM

✅ **Duplikasi Prevention**
- Tidak akan membuat record duplikat jika sudah ada
- Akan skip jika kombinasi siswa + mata kuliah + jenis asesmen sudah ada

✅ **Error Handling**
- Menampilkan warning jika siswa tidak ditemukan
- Melanjutkan proses meski ada error pada siswa tertentu
- Menampilkan summary hasil import

## Struktur Data

Setiap siswa akan memiliki 3 record nilai:

| Jenis Asesmen | Nilai |
|---|---|
| FORMATIF | Nilai dari kolom "Formatif" |
| KOMPETENSI | Nilai dari kolom "Kompetensi" |
| PORTOFOLIO | Nilai dari kolom "Portofolio" |

## Troubleshooting

### Error: "Mata kuliah tidak ditemukan"
- Pastikan mata kuliah "Desain Kreatif AI" sudah dibuat di database
- Cek nama mata kuliah di database (case-insensitive)

### Error: "Guru tidak ditemukan"
- Pastikan ada minimal 1 user dengan role GURU di database
- Script akan menggunakan guru pertama yang ditemukan

### Error: "Siswa dengan NIM xxx tidak ditemukan"
- Pastikan siswa sudah terdaftar di database dengan NIM yang sesuai
- Cek format NIM di database

## Modifikasi Script

Jika ingin menambah/mengubah data:
1. Edit array `nilaiData` di file `scripts/import-nilai-desain-kreatif-ai.ts`
2. Jalankan ulang script dengan `npm run import:nilai`

## Catatan
- Script ini aman untuk dijalankan berkali-kali (tidak akan membuat duplikat)
- Semua nilai akan disimpan dengan keterangan "Import dari spreadsheet - [JENIS_ASESMEN]"
- Guru yang digunakan adalah guru pertama yang ditemukan di database
