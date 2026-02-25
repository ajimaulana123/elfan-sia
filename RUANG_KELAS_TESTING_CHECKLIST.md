# Testing Checklist: Management Ruang Kelas

## Pre-requisites
- [ ] Database sudah di-setup (run `scripts\setup-ruang-kelas.bat`)
- [ ] Ada user dengan role ADMIN
- [ ] Development server running (`npm run dev`)

## Test Cases

### 1. Access Control
- [ ] Login sebagai ADMIN → Menu "Ruang Kelas" muncul di sidebar
- [ ] Login sebagai KARYAWAN → Menu "Ruang Kelas" TIDAK muncul
- [ ] Login sebagai MAHASISWA → Menu "Ruang Kelas" TIDAK muncul
- [ ] Akses langsung `/dashboard/ruang-kelas` sebagai non-ADMIN → Redirect ke dashboard

### 2. Create Ruang Kelas
- [ ] Klik "+ Tambah Ruang Kelas" → Form muncul
- [ ] Submit form kosong → Error validation muncul
- [ ] Submit dengan kode & nama saja → Berhasil dibuat
- [ ] Submit dengan semua field terisi → Berhasil dibuat
- [ ] Submit dengan kode yang sudah ada → Error "Kode ruangan sudah digunakan"
- [ ] Klik "Batal" → Form ditutup tanpa menyimpan

### 3. Read/View Ruang Kelas
- [ ] Halaman menampilkan tabel ruang kelas
- [ ] Data ditampilkan dengan benar (kode, nama, kapasitas, lokasi, status)
- [ ] Status Active ditampilkan dengan badge hijau
- [ ] Status Inactive ditampilkan dengan badge abu-abu
- [ ] Field kosong (kapasitas/lokasi) ditampilkan sebagai "-"

### 4. Update Ruang Kelas
- [ ] Klik "Edit" → Form inline muncul
- [ ] Ubah kode ruangan → Berhasil diupdate
- [ ] Ubah nama ruangan → Berhasil diupdate
- [ ] Ubah kapasitas → Berhasil diupdate
- [ ] Ubah lokasi → Berhasil diupdate
- [ ] Toggle status → Berhasil diupdate
- [ ] Ubah kode ke kode yang sudah ada → Error muncul
- [ ] Klik "Batal" → Perubahan tidak disimpan

### 5. Delete Ruang Kelas
- [ ] Klik "Hapus" → Konfirmasi muncul
- [ ] Konfirmasi "OK" → Data dihapus (soft delete)
- [ ] Konfirmasi "Cancel" → Data tidak dihapus
- [ ] Data yang dihapus tidak muncul di list

### 6. UI/UX
- [ ] Form responsive di mobile
- [ ] Tabel responsive di mobile
- [ ] Loading state muncul saat fetch data
- [ ] Error message jelas dan informatif
- [ ] Success feedback setelah create/update/delete

### 7. API Testing
- [ ] GET `/api/ruang-kelas` → Return array of ruang kelas
- [ ] POST `/api/ruang-kelas/create` dengan data valid → Return 201
- [ ] POST `/api/ruang-kelas/create` dengan data invalid → Return 400
- [ ] PUT `/api/ruang-kelas/update` dengan data valid → Return 200
- [ ] DELETE `/api/ruang-kelas/delete?id={id}` → Return 200
- [ ] Semua endpoint dengan non-ADMIN → Return 401

## Sample Test Data

```json
{
  "kodeRuangan": "R101",
  "namaRuangan": "Ruang Kuliah 101",
  "kapasitas": 40,
  "lokasi": "Gedung A Lantai 1",
  "status": true
}
```

```json
{
  "kodeRuangan": "LAB-KOMPUTER-1",
  "namaRuangan": "Laboratorium Komputer 1",
  "kapasitas": 30,
  "lokasi": "Gedung B Lantai 2",
  "status": true
}
```

```json
{
  "kodeRuangan": "AUD-UTAMA",
  "namaRuangan": "Auditorium Utama",
  "kapasitas": 200,
  "lokasi": "Gedung C",
  "status": false
}
```

## Expected Results

✅ All test cases should pass
✅ No console errors
✅ Data persists after page refresh
✅ Soft delete works (deletedAt field set)
✅ Only ADMIN can access the feature

## Troubleshooting

If tests fail:
1. Check browser console for errors
2. Check network tab for API responses
3. Verify database connection
4. Verify user role is ADMIN
5. Check Prisma schema is synced (`npx prisma generate`)
