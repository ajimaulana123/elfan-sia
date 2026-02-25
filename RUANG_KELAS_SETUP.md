# Setup Management Ruang Kelas

## Fitur yaan

Fitur Management Ruang Kelas untuk ADMIN dengan kemampuan CRUD lengkap.

## Field Database

- **namaRuangan**: varchar (wajib) - Nama ruang kelas
- **kapasitas**: int (opsional) - Kapasitas maksimal siswa
- **lokasi**: varchar (opsional) - Lokasi/gedung ruangan
- **status**: boolean (wajib) - Active/Inactive
- **kodeRuangan**: varchar (unique) - Kode unik ruangan
- **createdAt**: timestamp (otomatis)
- **updatedAt**: timestamp (otomatis saat update)
- **deletedAt**: timestamp (opsional, soft delete)

## File yang Dibuat

### API Routes
- `app/api/ruang-kelas/route.ts` - GET semua ruang kelas
- `app/api/ruang-kelas/create/route.ts` - POST create ruang kelas
- `app/api/ruang-kelas/update/route.ts` - PUT update ruang kelas
- `app/api/ruang-kelas/delete/route.ts` - DELETE soft delete ruang kelas

### Dashboard Pages
alaman utama
- `app/dashboard/ruang-kelas/RuangKelasManagement.tsx` - Komponen management
- `app/dashboard/ruang-kelas/RuangKelasList.tsx` - Komponen list
- `app/dashboard/ruang-kelas/CreateRuangKelasForm.tsx` - Form create

### Scripts
- `scripts/setup-ruang-kelas.bat` - Script setup database

## Cara Setup

1. Jalankan script setup:
```bash
scripts\setup-ruang-kelas.bat
```

2. Atau manual:
```bash
npx prisma generate
npx prisma db push
```

3. Login sebagai ADMIN

4. Akses menu "Ruang Kelas" di sidebar

## Akses

- **URL**: http://localhost:3000/dashboard/ruang-kelas
- **Role**: ADMIN only
- **Menu**: Muncul di sidebar untuk ADMIN

## Fitur CRUD

1. **Create**: Tambah ruang kelas baru dengan form
2. **Read**: Lihat daftar semua ruang kelas
3. **Update**: Edit data ruang kelas
4. **Delete**: Soft delete (klik 2x untuk konfirmasi)

## Catatan

- Kode ruangan auto-generate jika tidak diisi
- Soft delete: data tidak benar-benar dihapus
- Hanya ADMIN yang bisa akses fitur ini
- Menu ASISWA
