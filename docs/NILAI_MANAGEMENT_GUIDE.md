# Panduan Manajemen Nilai

## Deskripsi
Fitur manajemen nilai memungkinkan guru/karyawan untuk menginput, mengedit, dan menghapus nilai siswa pada mata kuliah yang mereka ajar.

## Flow Penggunaan

### 1. Login sebagai Guru/Karyawan
- Login menggunakan akun dengan role KARYAWAN
- Sistem akan menampilkan dashboard guru

### 2. Melihat Mata Kuliah yang Diajar
- Navigasi ke menu "Makul Ajar"
- Sistem menampilkan card untuk setiap mata kuliah yang Anda ajar
- Setiap card menunjukkan informasi mata kuliah (nama, kode, semester, dll)

### 3. Masuk ke Detail Kelas
- Klik salah satu card mata kuliah
- Anda akan masuk ke halaman detail kelas
- Halaman ini menampilkan:
  - Informasi lengkap mata kuliah
  - Statistik kelas (jumlah siswa, pertemuan, dll)
  - Tab untuk Daftar Siswa, Nilai, Tugas, dan Jadwal

### 4. Melihat Daftar Siswa & Nilai
- Tab "Daftar Siswa" menampilkan semua mahasiswa yang terdaftar di sistem
- Untuk setiap siswa, ditampilkan:
  - NIM
  - Nama lengkap
  - Nilai yang sudah diinput (dengan badge jenis asesmen)
  - Rata-rata nilai
  - Tombol "Input Nilai"

### 5. Input Nilai untuk Siswa
Ada 2 cara untuk input nilai:

**Cara 1: Dari Tab Daftar Siswa**
- Klik tombol "Input Nilai" pada baris siswa yang ingin diberi nilai
- Modal input nilai akan terbuka dengan siswa sudah terpilih otomatis
- Isi jenis asesmen dan nilai
- Klik "Simpan"

**Cara 2: Dari Tab Nilai**
- Klik tab "Nilai" atau tombol "Input Nilai" di header
- Klik tombol "+ Tambah Nilai"
- Pilih siswa dari dropdown
- Pilih jenis asesmen
- Masukkan nilai (0-100)
- Tambahkan keterangan jika diperlukan
- Klik "Simpan"

## Akses Fitur
- Role yang dapat mengakses: **KARYAWAN** (Guru)
- Lokasi: Dashboard → Makul Ajar → Detail Kelas → Tab "Daftar Siswa" atau "Nilai"

## Fitur Utama

### 1. Input Nilai Bersamaan (Bulk Input)
Guru dapat menginput nilai untuk semua siswa sekaligus dalam satu form:
- Pilih jenis asesmen yang sama untuk semua siswa
- Isi nilai untuk setiap siswa dalam tabel
- Fitur "Isi Semua dengan Nilai Sama" untuk mengisi nilai yang sama ke semua siswa
- Kosongkan nilai jika siswa tertentu tidak perlu dinilai
- Sistem akan menyimpan semua nilai sekaligus

### 2. Input Nilai Individual
Guru dapat menambahkan nilai untuk siswa satu per satu dengan data:
- **Siswa**: Pilih dari daftar siswa yang terdaftar (semua mahasiswa di sistem)
- **Jenis Asesmen**: 
  - Formatif (Badge: F, warna biru)
  - Kompetensi (Badge: K, warna hijau)
  - Portofolio (Badge: P, warna ungu)
- **Nilai**: Angka desimal antara 0-100
- **Keterangan**: Catatan tambahan (opsional)

### 3. Edit Nilai
- Klik tombol "Edit" pada baris nilai yang ingin diubah
- Semua field dapat diubah kecuali siswa
- Nilai akan otomatis ter-update dengan timestamp baru

### 4. Hapus Nilai
- Klik tombol "Hapus" pada baris nilai yang ingin dihapus
- Sistem menggunakan **soft delete** (data tidak benar-benar dihapus, hanya ditandai dengan `deletedAt`)
- Konfirmasi diperlukan sebelum menghapus

### 5. Lihat Daftar Nilai
**Tab Daftar Siswa:**
- Menampilkan semua siswa dengan ringkasan nilai mereka
- Badge menunjukkan jenis asesmen yang sudah diinput
- Rata-rata nilai dihitung otomatis dari semua nilai siswa

**Tab Nilai:**
- Tabel detail menampilkan semua nilai yang telah diinput
- Informasi yang ditampilkan:
  - Nama siswa
  - NIM
  - Jenis asesmen
  - Nilai
  - Keterangan
  - Aksi (Edit/Hapus)

## Catatan Penting

### Tentang Siswa
- Sistem menampilkan **semua mahasiswa** yang terdaftar di sistem
- Guru dapat menginput nilai untuk mahasiswa mana saja
- Nilai otomatis terikat dengan mata kuliah yang sedang dilihat
- Satu siswa dapat memiliki beberapa nilai dengan jenis asesmen berbeda untuk satu mata kuliah

### Tentang Jenis Asesmen
- **Formatif**: Penilaian formatif/harian
- **Kompetensi**: Penilaian kompetensi/ujian
- **Portofolio**: Penilaian portofolio/tugas besar
- Satu siswa bisa memiliki nilai untuk ketiga jenis asesmen

### Tentang Rata-rata Nilai
- Dihitung dari semua nilai yang sudah diinput untuk siswa tersebut di mata kuliah ini
- Jika belum ada nilai, akan menampilkan "-"
- Rata-rata ditampilkan dengan 2 desimal

## Validasi

### Nilai
- Harus berupa angka (float)
- Minimal: 0
- Maksimal: 100
- Tidak boleh kosong

### Jenis Asesmen
Hanya menerima 3 pilihan:
- FORMATIF
- KOMPETENSI
- PORTOFOLIO

### Siswa
- Harus memiliki role MAHASISWA
- Harus terdaftar dalam sistem

## Keamanan
- Hanya guru yang menginput nilai yang dapat mengedit/menghapus nilai tersebut
- Setiap nilai terikat dengan `guruId` yang menginputnya
- Session verification diperlukan untuk semua operasi

## Timestamp Otomatis
- `createdAt`: Diisi otomatis saat nilai pertama kali dibuat
- `updatedAt`: Diperbarui otomatis setiap kali ada perubahan
- `deletedAt`: Diisi otomatis saat nilai dihapus (soft delete)

## API Endpoints

### GET /api/nilai
Mengambil daftar nilai dengan filter:
- `mataKuliahId`: Filter berdasarkan mata kuliah
- Otomatis filter berdasarkan `guruId` untuk role KARYAWAN

### POST /api/nilai/create
Membuat nilai baru
```json
{
  "siswaId": "uuid",
  "mataKuliahId": "uuid",
  "jenisAsesmen": "FORMATIF|KOMPETENSI|PORTOFOLIO",
  "nilai": 85.5,
  "keterangan": "Nilai ujian tengah semester"
}
```

### PUT /api/nilai/update
Mengupdate nilai yang sudah ada
```json
{
  "id": "uuid",
  "siswaId": "uuid",
  "mataKuliahId": "uuid",
  "jenisAsesmen": "FORMATIF|KOMPETENSI|PORTOFOLIO",
  "nilai": 90.0,
  "keterangan": "Nilai diperbaiki"
}
```

### DELETE /api/nilai/delete
Menghapus nilai (soft delete)
```
DELETE /api/nilai/delete?id=uuid
```

## Tips Penggunaan
1. Gunakan "Input Bersamaan" untuk efisiensi saat menginput nilai ujian/asesmen yang sama untuk semua siswa
2. Gunakan "Tambah Nilai" individual untuk menginput nilai siswa tertentu atau jenis asesmen yang berbeda
3. Fitur "Isi Semua dengan Nilai Sama" berguna untuk nilai dasar yang kemudian bisa disesuaikan per siswa
4. Pastikan siswa sudah terdaftar sebelum menginput nilai
5. Gunakan jenis asesmen yang sesuai dengan tipe penilaian
6. Tambahkan keterangan untuk catatan penting (hanya tersedia di input individual)
7. Nilai yang sudah dihapus tidak akan muncul di daftar, tapi masih tersimpan di database
