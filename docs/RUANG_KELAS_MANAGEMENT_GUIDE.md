# Panduan Management Ruang Kelas

## Overview

Fitur Management Ruang Kelas memungkinkan admin untuk mengelola data ruang kelas yang digunakan untuk kegiatan perkuliahan. Fitur ini hanya dapat diakses oleh user dengan role ADMIN.

## Akses Menu

1. Login sebagai ADMIN
2. Di sidebar kiri, klik menu "Ruang Kelas"
3. Anda akan melihat halaman management ruang kelas

## Fitur-Fitur

### 1. Melihat Daftar Ruang Kelas

Halaman utama menampilkan tabel dengan kolom:
- Kode: Kode unik ruangan
- Nama Ruangan: Nama lengkap ruangan
- Kapasitas: Jumlah maksimal mahasiswa
- Lokasi: Lokasi fisik ruangan
- Status: Active/Inactive
- Aksi: Tombol Edit dan Hapus

### 2. Menambah Ruang Kelas Baru

1. Klik tombol "+ Tambah Ruang Kelas"
2. Isi form dengan data:
   - **Kode Ruangan** (wajib): Kode unik, contoh: R101, LAB-A1
   - **Nama Ruangan** (wajib): Nama lengkap, contoh: Ruang Kuliah 101
   - **Kapasitas** (opsional): Jumlah kursi/kapasitas, contoh: 40
   - **Lokasi** (opsional): Lokasi fisik, contoh: Gedung A Lantai 1
   - **Status** (wajib): Centang untuk Active, kosongkan untuk Inactive
3. Klik "Simpan"
4. Jika berhasil, ruang kelas baru akan muncul di daftar

### 3. Mengedit Ruang Kelas

1. Pada baris ruang kelas yang ingin diedit, klik tombol "Edit"
2. Form akan berubah menjadi mode edit inline
3. Ubah data yang diperlukan
4. Klik "Simpan" untuk menyimpan perubahan
5. Atau klik "Batal" untuk membatalkan

### 4. Menghapus Ruang Kelas

1. Pada baris ruang kelas yang ingin dihapus, klik tombol "Hapus"
2. Konfirmasi penghapusan
3. Data akan dihapus secara soft delete (tidak benar-benar dihapus dari database)

## Validasi

### Kode Ruangan
- Harus unik (tidak boleh sama dengan ruang kelas lain)
- Wajib diisi
- Jika kode sudah digunakan, akan muncul error

### Nama Ruangan
- Wajib diisi
- Bisa menggunakan huruf, angka, dan spasi

### Kapasitas
- Opsional
- Harus berupa angka positif
- Minimal 1 jika diisi

### Lokasi
- Opsional
- Bisa berisi teks bebas

### Status
- Wajib (default: Active)
- Active: Ruangan dapat digunakan
- Inactive: Ruangan tidak dapat digunakan

## Tips Penggunaan

1. **Penamaan Kode**: Gunakan format konsisten, misalnya:
   - R101, R102, R103 untuk ruang kuliah
   - LAB-A1, LAB-A2 untuk laboratorium
   - AUD-1, AUD-2 untuk auditorium

2. **Kapasitas**: Isi kapasitas untuk memudahkan penjadwalan kelas

3. **Lokasi**: Berikan informasi lokasi yang jelas untuk memudahkan pencarian

4. **Status**: Gunakan status Inactive untuk ruangan yang sedang renovasi atau tidak tersedia

## Contoh Data

```
Kode: R101
Nama: Ruang Kuliah 101
Kapasitas: 40
Lokasi: Gedung A Lantai 1
Status: Active
```

```
Kode: LAB-KOMPUTER-1
Nama: Laboratorium Komputer 1
Kapasitas: 30
Lokasi: Gedung B Lantai 2
Status: Active
```

```
Kode: AUD-UTAMA
Nama: Auditorium Utama
Kapasitas: 200
Lokasi: Gedung C
Status: Active
```

## Troubleshooting

### Error: "Kode ruangan sudah digunakan"
- Kode ruangan harus unik
- Gunakan kode yang berbeda

### Error: "Kode ruangan dan nama ruangan wajib diisi"
- Pastikan kedua field ini terisi

### Error: "Unauthorized"
- Pastikan Anda login sebagai ADMIN
- Jika masih error, coba logout dan login kembali

## API Endpoints (untuk Developer)

- `GET /api/ruang-kelas` - Ambil semua data
- `POST /api/ruang-kelas/create` - Buat baru
- `PUT /api/ruang-kelas/update` - Update data
- `DELETE /api/ruang-kelas/delete?id={id}` - Soft delete

## Database

Data disimpan di tabel `ruang_kelas` dengan soft delete menggunakan field `deletedAt`.
