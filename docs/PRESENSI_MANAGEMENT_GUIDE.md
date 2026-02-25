# Panduan Manajemen Presensi

## Deskripsi
Fitur manajemen presensi memungkinkan guru/karyawan untuk menginput, mengedit, dan menghapus presensi siswa pada mata kuliah yang mereka ajar.

## Akses Fitur
- Role yang dapat mengakses: **KARYAWAN** (Guru)
- Lokasi: Dashboard → Makul Ajar → Detail Kelas → Tab "Presensi"

## Fitur Utama

### 1. Input Presensi Bersamaan (Bulk Input)
Guru dapat menginput presensi untuk semua siswa sekaligus dalam satu tanggal:
- Pilih tanggal presensi
- Pilih status untuk setiap siswa dengan tombol warna:
  - **Hadir** (hijau)
  - **Sakit** (kuning)
  - **Izin** (biru)
  - **Alfa** (merah)
- Fitur "Semua [Status]" untuk mengisi status yang sama ke semua siswa
- Kosongkan status jika siswa tertentu tidak perlu diisi
- Sistem akan menyimpan semua presensi sekaligus

### 2. Input Presensi Individual
Guru dapat menambahkan presensi untuk siswa satu per satu dengan data:
- **Siswa**: Pilih dari daftar siswa yang terdaftar
- **Tanggal**: Pilih tanggal presensi
- **Status**: 
  - Hadir (hijau)
  - Sakit (kuning)
  - Izin (biru)
  - Alfa (merah)
- **Keterangan**: Catatan tambahan (opsional)

### 3. Edit Presensi
- Klik tombol "Edit" pada baris presensi yang ingin diubah
- Status dan keterangan dapat diubah
- Siswa dan pertemuan ke tidak dapat diubah
- Presensi akan otomatis ter-update dengan timestamp baru

### 4. Hapus Presensi
- Klik tombol "Hapus" pada baris presensi yang ingin dihapus
- Sistem menggunakan **soft delete** (data tidak benar-benar dihapus, hanya ditandai dengan `deletedAt`)
- Konfirmasi diperlukan sebelum menghapus

### 5. Filter Presensi
- Dropdown "Semua Tanggal" untuk filter berdasarkan tanggal tertentu
- Tabel menampilkan presensi yang sudah diinput dengan informasi:
  - Tanggal (format: Hari, DD Bulan YYYY)
  - NIM
  - Nama siswa
  - Status (dengan badge berwarna)
  - Keterangan
  - Aksi (Hapus)

## Validasi

### Tanggal
- Harus berupa tanggal yang valid
- Tidak boleh kosong
- Format: YYYY-MM-DD

### Status Presensi
Hanya menerima 4 pilihan:
- HADIR (hijau)
- SAKIT (kuning)
- IZIN (biru)
- ALFA (merah)

### Siswa
- Harus memiliki role MAHASISWA
- Harus terdaftar dalam sistem
- Tidak boleh duplikat presensi untuk siswa yang sama di tanggal yang sama

## Keamanan
- Hanya guru yang menginput presensi yang dapat mengedit/menghapus presensi tersebut
- Setiap presensi terikat dengan `guruId` yang menginputnya
- Session verification diperlukan untuk semua operasi

## Timestamp Otomatis
- `createdAt`: Diisi otomatis saat presensi pertama kali dibuat
- `updatedAt`: Diperbarui otomatis setiap kali ada perubahan
- `deletedAt`: Diisi otomatis saat presensi dihapus (soft delete)

## API Endpoints

### GET /api/presensi
Mengambil daftar presensi dengan filter:
- `mataKuliahId`: Filter berdasarkan mata kuliah
- `tanggal`: Filter berdasarkan tanggal tertentu (format: YYYY-MM-DD)
- Otomatis filter berdasarkan `guruId` untuk role KARYAWAN

### POST /api/presensi/create
Membuat presensi baru
```json
{
  "siswaId": "uuid",
  "mataKuliahId": "uuid",
  "tanggal": "2024-01-15",
  "status": "HADIR|SAKIT|IZIN|ALFA",
  "keterangan": "Catatan tambahan"
}
```

### PUT /api/presensi/update
Mengupdate presensi yang sudah ada
```json
{
  "id": "uuid",
  "status": "HADIR|SAKIT|IZIN|ALFA",
  "keterangan": "Catatan diperbarui"
}
```

### DELETE /api/presensi/delete
Menghapus presensi (soft delete)
```
DELETE /api/presensi/delete?id=uuid
```

## Tips Penggunaan
1. Gunakan "Input Presensi" untuk mengisi presensi semua siswa sekaligus per tanggal
2. Gunakan tombol "Semua Hadir" sebagai default, lalu ubah status siswa yang tidak hadir
3. Tambahkan keterangan untuk catatan penting (misal: sakit dengan surat dokter)
4. Gunakan filter tanggal untuk melihat rekap presensi per tanggal
5. Presensi yang sudah dihapus tidak akan muncul di daftar, tapi masih tersimpan di database
6. Tanggal yang sama tidak bisa diinput dua kali untuk siswa yang sama

## Migrasi Database
Setelah menambahkan model Presensi, jalankan:
```bash
npx prisma migrate dev --name add_presensi_with_tanggal
npx prisma generate
```
