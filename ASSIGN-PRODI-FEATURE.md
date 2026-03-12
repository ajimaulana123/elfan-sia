# Fitur Assign Prodi ke Mata Kuliah

## Masalah
Mata kuliah yang dibuat sebelum implementasi relasi prodi tidak memiliki:
- Koneksi ke program studi
- Kode mata kuliah per prodi
- Assignment guru pengajar

## Solusi

### 1. API Endpoint Baru
**POST /api/matakuliah/assign-prodi**

Endpoint untuk menambahkan prodi ke mata kuliah yang sudah ada.

**Request Body:**
```json
{
  "mataKuliahId": "uuid-mata-kuliah",
  "prodis": [
    {
      "prodiId": "uuid-prodi",
      "code": "IF-001", // optional, akan auto-generate jika kosong
      "blokKe": "1", // optional
      "guruIds": ["uuid-guru-1", "uuid-guru-2"] // optional
    }
  ]
}
```

**Fitur:**
- Auto-generate kode mata kuliah per prodi (format: PRODI-XXX)
- Validasi kode tidak duplikat
- Validasi prodi belum di-assign sebelumnya
- Otomatis membuat record pengajaran_mata_kuliah untuk guru yang dipilih

### 2. Komponen UI Baru
**AssignProdiForm.tsx**

Form untuk assign prodi ke mata kuliah existing dengan fitur:
- Pilih multiple prodi (checkbox)
- Auto-generate kode per prodi
- Input blok dwi wulan (optional)
- **Auto-checklist guru yang sudah terdaftar di mata kuliah lama**
  - Guru existing ditampilkan dengan background hijau
  - Tanda ✓ untuk guru yang sudah terdaftar
  - Info jumlah guru existing di header
- Pilih multiple guru per prodi (optional)
- Validasi dan error handling

### 3. Update MataKuliahList
**Perubahan:**
- Deteksi mata kuliah tanpa prodi
- Tampilkan warning box kuning untuk mata kuliah incomplete
- Tombol "Assign Prodi" untuk mata kuliah yang belum punya prodi
- Extract existing guru dari struktur lama (pengajaran_mata_kuliah dengan mataKuliahId)
- Pass existing guru IDs ke AssignProdiForm untuk auto-checklist
- Modal form untuk assign prodi

### 4. Update API Route
**GET /api/matakuliah**

Sekarang include data guru dari struktur lama:
- `mata_kuliah_prodi` dengan `pengajaran_mata_kuliah` (struktur baru)
- `pengajaran_mata_kuliah` langsung ke `mata_kuliah` (struktur lama)

Ini memungkinkan form untuk mendeteksi guru yang sudah ada dan auto-checklist mereka.

## Cara Penggunaan

### Untuk Mata Kuliah Baru
Gunakan form "Tambah Mata Kuliah Baru" yang sudah support multi-prodi dari awal.

### Untuk Mata Kuliah Lama (Incomplete)
1. Buka halaman Daftar Mata Kuliah
2. Cari mata kuliah dengan warning box kuning "belum terhubung dengan program studi"
3. Klik tombol "Assign Prodi"
4. **Guru yang sudah terdaftar akan otomatis ter-checklist** untuk setiap prodi yang dipilih
   - Guru existing ditandai dengan background hijau dan tanda ✓
   - Info jumlah guru existing ditampilkan di header form
5. Pilih prodi yang ingin di-assign
6. Untuk setiap prodi:
   - Kode akan auto-generate (bisa lihat preview)
   - Isi blok dwi wulan (optional)
   - Guru existing sudah ter-checklist otomatis
   - Bisa tambah atau kurangi guru sesuai kebutuhan
7. Klik "Assign Prodi"
8. Mata kuliah sekarang sudah lengkap dengan prodi dan guru

## Validasi

### Backend Validation:
- Mata kuliah harus exist
- Minimal 1 prodi dipilih
- Kode tidak boleh duplikat
- Prodi tidak boleh sudah di-assign sebelumnya
- Guru ID harus valid

### Frontend Validation:
- Minimal 1 prodi harus dipilih
- Form tidak bisa submit saat loading

## Auto-Generate Kode

Format: `{PRODI_CODE}-{SEQUENCE}`

Contoh:
- IF-001, IF-002, IF-003 (Informatika)
- SI-001, SI-002, SI-003 (Sistem Informasi)
- AE-001, AE-002, AE-003 (AI Engineer)

Jika prodi tidak punya code, akan menggunakan 2 huruf pertama nama prodi.

## Database Changes

Tidak ada perubahan schema, menggunakan struktur yang sudah ada:
- `mata_kuliah_prodi` (junction table)
- `pengajaran_mata_kuliah` (guru assignments)

## Button Colors (Sesuai Standards)

- **Assign Prodi**: Yellow (bg-yellow-500 hover:bg-yellow-600) - Update action
- **Cancel**: Gray border (variant="outline") - Cancel action
- **Delete**: Red (variant="destructive") - Destructive action

## Testing

1. Buat mata kuliah baru tanpa prodi (jika ada data lama)
2. Assign guru ke mata kuliah tersebut (struktur lama)
3. Verify warning box muncul di list
4. Klik "Assign Prodi"
5. **Verify guru existing sudah ter-checklist otomatis**
6. **Verify guru existing ditampilkan dengan background hijau dan tanda ✓**
7. Pilih 1-2 prodi
8. Verify kode auto-generate
9. Verify guru tetap ter-checklist untuk semua prodi yang dipilih
10. Bisa tambah atau kurangi guru
11. Submit dan verify success
12. Refresh page dan verify data tersimpan
13. Verify tidak bisa assign prodi yang sama 2x

## Key Features

### Auto-Checklist Guru Existing
- Saat form dibuka, sistem otomatis detect guru yang sudah di-assign ke mata kuliah (struktur lama)
- Guru existing otomatis ter-checklist untuk setiap prodi yang dipilih
- Visual indicator:
  - Background hijau untuk guru existing
  - Tanda ✓ di samping nama guru
  - Info jumlah guru existing di header form
- User tetap bisa menambah atau mengurangi guru sesuai kebutuhan per prodi

## Future Improvements

- Bulk assign prodi untuk multiple mata kuliah sekaligus
- Edit/update prodi assignment yang sudah ada
- Remove prodi assignment
- History log untuk perubahan assignment
