# Fitur Deskripsi Capaian Siswa

## Deskripsi
Fitur ini memungkinkan guru untuk mengisi deskripsi capaian untuk setiap siswa yang diajar berdasarkan mata kuliah tertentu. Deskripsi ini mencatat pencapaian, kemajuan, dan perkembangan siswa dalam mata kuliah tersebut.

## Akses
- **Role yang dapat mengakses**: KARYAWAN (Guru) dan ADMIN
- **Lokasi**: Dashboard > Makul Ajar > [Detail Kelas] > Tab "Deskripsi Capaian"

## Fitur CRUD

### 1. Create (Tambah Deskripsi)

#### Input Bersamaan (Bulk Input) - Cara Utama
- Klik tombol "Input Deskripsi Bersamaan"
- Tampil form untuk semua siswa sekaligus
- Fitur template: isi template deskripsi dan terapkan ke semua siswa
- Edit individual untuk setiap siswa jika diperlukan
- Hanya deskripsi yang diisi yang akan disimpan
- Otomatis create atau update jika sudah ada

### 2. Read (Lihat Deskripsi)
- Menampilkan semua deskripsi capaian untuk mata kuliah tertentu
- Guru hanya melihat deskripsi yang dibuat olehnya sendiri
- Admin dapat melihat semua deskripsi
- Menampilkan nama siswa, NIP, deskripsi, dan timestamp update terakhir

### 3. Update (Edit Deskripsi)
- Klik tombol "Edit" pada deskripsi yang ingin diubah
- Form edit akan muncul di atas list
- Guru dapat mengedit deskripsi yang telah dibuat
- Tidak dapat mengubah siswa yang dipilih (hanya deskripsi)
- Timestamp updatedAt otomatis diperbarui
- Klik "Batal" untuk membatalkan edit

### 4. Delete (Hapus Deskripsi)
- Guru dapat menghapus deskripsi yang telah dibuat
- Konfirmasi sebelum penghapusan
- Admin dapat menghapus semua deskripsi

## API Endpoints

### GET /api/deskripsi-capaian
Query params:
- `mataKuliahId` (optional): Filter berdasarkan mata kuliah
- `siswaId` (optional): Filter berdasarkan siswa

Response: Array of DeskripsiCapaian objects

### POST /api/deskripsi-capaian/create
Body:
```json
{
  "siswaId": "uuid",
  "mataKuliahId": "uuid",
  "deskripsi": "text"
}
```

### POST /api/deskripsi-capaian/bulk-create
Body:
```json
{
  "mataKuliahId": "uuid",
  "deskripsiList": [
    {
      "siswaId": "uuid1",
      "deskripsi": "text1"
    },
    {
      "siswaId": "uuid2",
      "deskripsi": "text2"
    }
  ]
}
```

Response:
```json
{
  "message": "Bulk deskripsi capaian berhasil diproses",
  "results": {
    "created": 5,
    "updated": 3,
    "errors": []
  }
}
```

### PUT /api/deskripsi-capaian/update
Body:
```json
{
  "id": "uuid",
  "deskripsi": "text"
}
```

### DELETE /api/deskripsi-capaian/delete
Query params:
- `id`: UUID deskripsi yang akan dihapus

## Database Schema

```prisma
model DeskripsiCapaian {
  id            String      @id @default(uuid()) @db.Uuid
  siswaId       String      @db.Uuid
  mataKuliahId  String      @db.Uuid
  guruId        String      @db.Uuid
  deskripsi     String      @db.Text
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt

  siswa       User        @relation("DeskripsiCapaianSiswa", fields: [siswaId], references: [id], onDelete: Cascade)
  guru        User        @relation("DeskripsiCapaianGuru", fields: [guruId], references: [id], onDelete: Cascade)
  mataKuliah  MataKuliah  @relation(fields: [mataKuliahId], references: [id], onDelete: Cascade)

  @@unique([siswaId, mataKuliahId, guruId])
  @@map("deskripsi_capaian")
}
```

## Komponen UI

### DeskripsiCapaianManagement.tsx
Komponen utama yang menangani:
- Tombol untuk membuka bulk input
- Form edit deskripsi (muncul saat klik Edit)
- List deskripsi yang sudah ada
- Operasi Read, Update, Delete
- State management

### BulkDeskripsiInput.tsx
Komponen untuk input bersamaan:
- Form untuk semua siswa sekaligus
- Template deskripsi yang bisa diterapkan ke semua siswa
- Edit individual per siswa
- Bulk create/update ke API
- Validasi dan error handling

### MakulAjarDetail.tsx
Diupdate untuk menambahkan:
- Tab "Deskripsi Capaian"
- Import dan render DeskripsiCapaianManagement

## Keamanan
- Autentikasi menggunakan JWT token dari cookies
- Authorization: hanya KARYAWAN dan ADMIN yang dapat mengakses
- Guru hanya dapat mengedit/hapus deskripsi miliknya sendiri
- Admin memiliki akses penuh
- Validasi ownership sebelum update/delete

## Cara Penggunaan

### Input Bersamaan (Bulk Input) - Cara Utama
1. Login sebagai guru (role KARYAWAN)
2. Buka Dashboard > Makul Ajar
3. Pilih salah satu kelas yang diajar
4. Klik tab "Deskripsi Capaian"
5. Klik tombol "Input Deskripsi Bersamaan"
6. (Opsional) Isi template deskripsi dan klik "Terapkan ke Semua Siswa"
7. Edit deskripsi untuk setiap siswa sesuai kebutuhan
8. Kosongkan deskripsi jika tidak ingin mengisi untuk siswa tertentu
9. Klik "Simpan Semua Deskripsi"
10. Sistem akan otomatis create atau update deskripsi yang sudah ada

### Edit Deskripsi Individual
1. Di tab "Deskripsi Capaian", lihat list deskripsi yang sudah ada
2. Klik tombol "Edit" pada deskripsi yang ingin diubah
3. Form edit akan muncul di atas list
4. Edit deskripsi sesuai kebutuhan
5. Klik "Update" untuk menyimpan atau "Batal" untuk membatalkan

### Hapus Deskripsi
1. Di tab "Deskripsi Capaian", lihat list deskripsi yang sudah ada
2. Klik tombol "Hapus" pada deskripsi yang ingin dihapus
3. Konfirmasi penghapusan

## Catatan
- Satu guru hanya bisa membuat satu deskripsi per siswa per mata kuliah
- Deskripsi dapat diupdate kapan saja
- Bulk input akan otomatis create atau update deskripsi yang sudah ada
- Template deskripsi memudahkan pengisian untuk banyak siswa dengan deskripsi serupa
- Timestamp updatedAt otomatis mencatat waktu perubahan terakhir
- Cascade delete: jika user atau mata kuliah dihapus, deskripsi terkait juga akan terhapus
- Bulk input hanya menyimpan deskripsi yang diisi (tidak kosong)
