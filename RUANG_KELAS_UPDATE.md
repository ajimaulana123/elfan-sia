uang-kelas/update/route.ts**
   - Menghapus validasi uniqueness `kodeRuangan`
   - Update data update

## Cara Menjalankan

Database sudah diupdate menggunakan:
```bash
npx prisma db push
```

Jika Prisma Client belum ter-generate ulang, jalankan:
```bash
npx prisma generate
```

## Catatan

Setelah perubahan ini, ruang kelas hanya akan diidentifikasi dengan:
- ID (UUID)
- Nama Ruangan
- Kapasitas
- Lokasi
- Status
e interface `RuangKelas`

3. **app/dashboard/ruang-kelas/CreateRuangKelasForm.tsx**
   - Menghapus input field "Kode Ruangan"
   - Update state `formData`

4. **app/dashboard/ruang-kelas/RuangKelasManagement.tsx**
   - Menghapus field `kodeRuangan` dari form edit
   - Update interface `RuangKelas`
   - Update state `formData` di `EditRuangKelasForm`

5. **app/api/ruang-kelas/create/route.ts**
   - Menghapus validasi `kodeRuangan`
   - Menghapus auto-generate kode ruangan
   - Update data creation

6. **app/api/rangan` juga dihapus

### File yang Diupdate

1. **prisma/schema.prisma**
   - Menghapus field `kodeRuangan` dari model `RuangKelas`

2. **app/dashboard/ruang-kelas/RuangKelasList.tsx**
   - Menghapus kolom "Kode" dari tabel
   - UpdatKode Ruangan

## Perubahan yang Dilakukan

Field `kodeRuangan` telah dihapus dari sistem manajemen ruang kelas.

### Database Schema
- Kolom `kodeRuangan` dihapus dari tabel `ruang_kelas`
- Unique constraint pada `kodeRu# Update Ruang Kelas - Penghapusan 