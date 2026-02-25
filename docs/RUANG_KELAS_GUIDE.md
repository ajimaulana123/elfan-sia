 belum ditentukan
6. **Lokasi**: Bisa null jika belum ditentukan

## Troubleshooting

### Error: "Kode ruangan already exists"
Gunakan kode ruangan yang berbeda atau biarkan kosong untuk auto-generate.

### Error: "Unauthorized"
Pastikan Anda login sebagai ADMIN.

### Menu tidak muncul
Pastikan Anda login sebagai ADMIN. Menu Ruang Kelas hanya muncul untuk role ADMIN.
ah siap:

```bash
# Windows
scripts\setup-ruang-kelas.bat
```

Script akan:
1. Generate Prisma client
2. Push schema ke database

## Catatan Penting

1. **Soft Delete**: Data yang dihapus tidak benar-benar hilang dari database, hanya ditandai dengan `deletedAt`
2. **Kode Ruangan Unik**: Setiap kode ruangan harus unik
3. **Auto-generate Kode**: Jika kode ruangan tidak diisi, sistem akan generate otomatis dengan format `RK-{timestamp}`
4. **Validasi**: Nama ruangan wajib diisi
5. **Kapasitas**: Bisa null jika`json
{
  "kodeRuangan": "RK-101",
  "namaRuangan": "Ruang Kelas A1",
  "kapasitas": 40,
  "lokasi": "Gedung A Lantai 1",
  "status": true
}
```

### PUT /api/ruang-kelas/update
Update data ruang kelas

**Request Body:**
```json
{
  "id": "uuid",
  "kodeRuangan": "RK-101",
  "namaRuangan": "Ruang Kelas A1",
  "kapasitas": 45,
  "lokasi": "Gedung A Lantai 1",
  "status": true
}
```

### DELETE /api/ruang-kelas/delete?id={id}
Soft delete ruang kelas

## Setup

Jalankan script setup untuk memastikan database sudeTime  @updatedAt
  deletedAt    DateTime?
}
```

## API Endpoints

### GET /api/ruang-kelas
Mengambil semua data ruang kelas (yang belum dihapus)

**Response:**
```json
[
  {
    "id": "uuid",
    "kodeRuangan": "RK-101",
    "namaRuangan": "Ruang Kelas A1",
    "kapasitas": 40,
    "lokasi": "Gedung A Lantai 1",
    "status": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### POST /api/ruang-kelas/create
Membuat ruang kelas baru

**Request Body:**
``ntuk konfirmasi penghapusan
- Menggunakan soft delete (data tidak benar-benar dihapus, hanya ditandai dengan deletedAt)

## Database Schema

```prisma
model RuangKelas {
  id           String    @id @default(uuid())
  kodeRuangan  String    @unique
  namaRuangan  String
  kapasitas    Int?
  lokasi       String?
  status       Boolean   @default(true)
  createdAt    DateTime  @default(now())
  updatedAt    Dattuk ruangan. Jika kosong, akan di-generate otomatis
- **Nama Ruangan** (wajib): Nama ruang kelas (contoh: "Ruang Kelas A1")
- **Kapasitas** (opsional): Jumlah maksimal siswa yang dapat ditampung
- **Lokasi/Gedung** (opsional): Lokasi fisik ruangan (contoh: "Gedung A Lantai 1")
- **Status** (wajib): Active atau Inactive (default: Active)

### 3. Edit Ruang Kelas
Klik tombol "Edit" pada baris ruang kelas yang ingin diubah.

### 4. Hapus Ruang Kelas
- Klik tombol "Delete" pada baris ruang kelas
- Klik "Confirm?" ula data ruang kelas yang digunakan untuk kegiatan pembelajaran.

## Akses
- **Role**: Hanya ADMIN
- **URL**: `/dashboard/ruang-kelas`

## Fitur

### 1. Lihat Daftar Ruang Kelas
- Menampilkan semua ruang kelas yang aktif (belum dihapus)
- Informasi yang ditampilkan:
  - Kode Ruangan
  - Nama Ruangan
  - Kapasitas
  - Lokasi/Gedung
  - Status (Active/Inactive)

### 2. Tambah Ruang Kelas Baru
Klik tombol "Tambah Ruang Kelas" untuk membuat data baru.

**Field yang tersedia:**
- **Kode Ruangan** (opsional): Kode unik unew
Fitur Management Ruang Kelas memungkinkan admin untuk mengelo# Panduan Management Ruang Kelas

## Overvi