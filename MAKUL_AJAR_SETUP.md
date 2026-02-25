# Setup Makul Ajar Feature

Fitur "Makul Ajar" untuk guru/karyawan telah berhasil ditambahkan!

## Fitur

Menu "Makul Ajar" menampilkan:
- ✅ Daftar mata kuliah yang diampu oleh guru (sesuai yang login)
- ✅ Jumlah siswa per mata kuliah
- ✅ Semester atau siklus dwi wulan
- ✅ Tahun ajaran
- ✅ Button "Lihat Detail" untuk informasi lengkap
- ✅ Card layout yang responsive

## Database Schema

### Model Baru: PengajaranMataKuliah

```prisma
model PengajaranMataKuliah {
  id              String    @id @default(uuid())
  guruId          String    // Relasi ke User (guru/karyawan)
  mataKuliahId    String    // Relasi ke MataKuliah
  semester        String?   // e.g., "Ganjil 2024/2025" atau "Dwi Wulan 1"
  tahunAjaran     String?   // e.g., "2024/2025"
  jumlahSiswa     Int       // Jumlah siswa yang mengikuti
  keterangan      String?   // Keterangan tambahan
  status          Boolean   // Aktif/Tidak Aktif
  createdAt       DateTime
  updatedAt       DateTime
  deletedAt       DateTime? // Soft delete
}
```

## Setup

### 1. Stop Development Server
Tekan `Ctrl+C` di terminal yang menjalankan `npm run dev`

### 2. Jalankan Script Setup
```bash
scripts\setup-makul-ajar.bat
```

Script ini akan:
1. Stop semua proses Node.js
2. Hapus cache Prisma
3. Generate Prisma Client baru
4. Push schema ke database (membuat tabel baru)

### 3. Start Development Server
```bash
npm run dev
```

## Cara Menggunakan

### Untuk Guru/Karyawan:

1. **Login** sebagai user dengan role KARYAWAN atau ADMIN
2. **Klik menu "Makul Ajar"** di sidebar
3. **Lihat daftar** mata kuliah yang Anda ampu
4. **Klik "Lihat Detail"** untuk informasi lengkap

### Halaman List:
- Menampilkan card untuk setiap mata kuliah
- Informasi: Kode, Nama, SKS, Blok
- Semester/Siklus dan Tahun Ajaran
- Jumlah siswa
- Keterangan (jika ada)

### Halaman Detail:
- Informasi lengkap mata kuliah
- Informasi pengajaran (semester, tahun ajaran, jumlah siswa)
- Informasi pengampu (nama, NIP, email)
- Keterangan tambahan
- Informasi sistem (created, updated)

## Menambahkan Data Pengajaran

Karena ini adalah data relasi, Anda perlu menambahkan data melalui:

### Opsi 1: Prisma Studio (Recommended untuk Testing)
```bash
npx prisma studio
```
1. Buka tabel `pengajaran_mata_kuliah`
2. Klik "Add record"
3. Isi data:
   - `guruId`: ID user yang akan mengampu (copy dari tabel users)
   - `mataKuliahId`: ID mata kuliah (copy dari tabel mata_kuliah)
   - `semester`: e.g., "Ganjil 2024/2025" atau "Dwi Wulan 1"
   - `tahunAjaran`: e.g., "2024/2025"
   - `jumlahSiswa`: e.g., 30
   - `keterangan`: Optional
   - `status`: true
4. Save

### Opsi 2: SQL Direct (untuk Production)
```sql
INSERT INTO pengajaran_mata_kuliah (
  id, 
  "guruId", 
  "mataKuliahId", 
  semester, 
  "tahunAjaran", 
  "jumlahSiswa", 
  status, 
  "createdAt", 
  "updatedAt"
) VALUES (
  gen_random_uuid(),
  'user-id-here',
  'matakuliah-id-here',
  'Ganjil 2024/2025',
  '2024/2025',
  30,
  true,
  NOW(),
  NOW()
);
```

### Opsi 3: API Endpoint (Future Enhancement)
Bisa ditambahkan API untuk CRUD pengajaran mata kuliah oleh admin.

## Contoh Data

### Semester/Siklus:
- "Ganjil 2024/2025"
- "Genap 2024/2025"
- "Dwi Wulan 1"
- "Dwi Wulan 2"
- "Dwi Wulan 3"
- "Dwi Wulan 4"
- "Dwi Wulan 5"
- "Dwi Wulan 6"

### Tahun Ajaran:
- "2024/2025"
- "2025/2026"

## API Endpoints

### GET /api/makul-ajar
- Mendapatkan daftar mata kuliah yang diampu oleh user yang login
- Auth: KARYAWAN atau ADMIN
- Response: Array of pengajaran dengan relasi mataKuliah

### GET /api/makul-ajar/[id]
- Mendapatkan detail pengajaran mata kuliah
- Auth: KARYAWAN (owner) atau ADMIN
- Response: Detail pengajaran dengan relasi mataKuliah dan guru

## Access Control

- **KARYAWAN**: Hanya bisa melihat mata kuliah yang diampu sendiri
- **ADMIN**: Bisa melihat semua mata kuliah (termasuk yang diampu orang lain)
- **MAHASISWA**: Tidak bisa akses menu ini

## UI Components

### MakulAjarList.tsx
- Grid layout responsive (1 kolom mobile, 2 tablet, 3 desktop)
- Card untuk setiap mata kuliah
- Icons untuk semester, tahun ajaran, dan jumlah siswa
- Button "Lihat Detail"

### MakulAjarDetail.tsx
- Layout detail lengkap
- Section terpisah untuk:
  - Informasi Mata Kuliah
  - Informasi Pengajaran
  - Keterangan
  - Informasi Pengampu
  - Informasi Sistem
- Button "Kembali"
- Badge status

## Future Enhancements

Fitur yang bisa ditambahkan di masa depan:
- [ ] CRUD pengajaran mata kuliah oleh admin
- [ ] Filter dan search mata kuliah
- [ ] Export data ke Excel/PDF
- [ ] Statistik pengajaran
- [ ] Absensi siswa
- [ ] Nilai siswa
- [ ] Materi pembelajaran
- [ ] Jadwal pertemuan
- [ ] Notifikasi untuk guru

## Troubleshooting

### Menu "Makul Ajar" tidak muncul
- **Penyebab**: User bukan KARYAWAN atau ADMIN
- **Solusi**: Login dengan user yang memiliki role KARYAWAN atau ADMIN

### Data kosong
- **Penyebab**: Belum ada data pengajaran di database
- **Solusi**: Tambahkan data melalui Prisma Studio atau SQL

### Error "Cannot read properties of undefined"
- **Penyebab**: Prisma Client belum di-generate ulang
- **Solusi**: Jalankan `npx prisma generate` dan restart server

### Error 401 Unauthorized
- **Penyebab**: Session expired atau user tidak memiliki akses
- **Solusi**: Logout dan login kembali

## Best Practices

1. **Semester Naming**: Gunakan format konsisten untuk semester
2. **Tahun Ajaran**: Gunakan format "YYYY/YYYY" (e.g., "2024/2025")
3. **Jumlah Siswa**: Update secara berkala sesuai data aktual
4. **Status**: Set false jika mata kuliah sudah tidak aktif
5. **Soft Delete**: Gunakan deletedAt untuk menghapus data (jangan hard delete)
