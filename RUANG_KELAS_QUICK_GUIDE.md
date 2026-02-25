# Quick Guide: Management Ruang Kelas

## Setup (One-time)

```bash
# Run setup script
scripts\setup-ruang-kelas.bat

# Or manually:
npx prisma generate
npx prisma db push
```

## Akses Fitur

1. Login sebagai **ADMIN**
2. Klik menu **"Ruang Kelas"** di sidebar
3. Mulai mengelola data ruang kelas

## Quick Actions

### Tambah Ruang Kelas
1. Klik "+ Tambah Ruang Kelas"
2. Isi form (kode & nama wajib)
3. Klik "Simpan"

### Edit Ruang Kelas
1. Klik "Edit" pada baris yang ingin diubah
2. Ubah data
3. Klik "Simpan"

### Hapus Ruang Kelas
1. Klik "Hapus" pada baris yang ingin dihapus
2. Konfirmasi

## Field Requirements

| Field | Required | Type | Example |
|-------|----------|------|---------|
| Kode Ruangan | ✅ Yes | String (unique) | R101, LAB-A1 |
| Nama Ruangan | ✅ Yes | String | Ruang Kuliah 101 |
| Kapasitas | ❌ No | Integer | 40 |
| Lokasi | ❌ No | String | Gedung A Lt. 1 |
| Status | ✅ Yes | Boolean | Active/Inactive |

## Access Control

- ✅ ADMIN: Full access (CRUD)
- ❌ KARYAWAN: No access
- ❌ MAHASISWA: No access

## API Endpoints

```
GET    /api/ruang-kelas          # List all
POST   /api/ruang-kelas/create   # Create new
PUT    /api/ruang-kelas/update   # Update
DELETE /api/ruang-kelas/delete   # Soft delete
```

## Notes

- Kode ruangan harus unik
- Soft delete digunakan (data tidak benar-benar dihapus)
- Status default adalah Active
- Kapasitas dan lokasi bersifat opsional

## Documentation

- Setup & API: [RUANG_KELAS_SETUP.md](./RUANG_KELAS_SETUP.md)
- User Guide: [docs/RUANG_KELAS_MANAGEMENT_GUIDE.md](./docs/RUANG_KELAS_MANAGEMENT_GUIDE.md)
