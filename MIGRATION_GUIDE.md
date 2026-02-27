# Migration Guide: KARYAWAN → GURU

Panduan untuk mengubah role KARYAWAN menjadi GURU di database.

## Langkah-langkah Migration

### 1. Generate Prisma Client Baru
```bash
npx prisma generate
```

### 2. Buat Migration Baru
```bash
npx prisma migrate dev --name change_karyawan_to_guru
```

### 3. Update Data Existing (Manual SQL)
Jika migration otomatis tidak mengupdate data existing, jalankan SQL berikut:

```sql
UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';
```

Atau gunakan Prisma Studio:
```bash
npx prisma studio
```
Lalu update manual role KARYAWAN → GURU

### 4. Verifikasi Perubahan
```bash
npx prisma studio
```
Cek tabel `users` dan pastikan tidak ada role KARYAWAN lagi.

### 5. Re-seed Database (Opsional)
Jika ingin reset dan seed ulang:
```bash
npx prisma migrate reset
npx prisma db seed
```

## Catatan Penting

- ✅ Semua file kode sudah diupdate (API routes, components, pages)
- ✅ Schema Prisma sudah diupdate
- ✅ Seed data sudah diupdate
- ⚠️ Data existing di database perlu diupdate manual

## Rollback (Jika Diperlukan)

Jika ingin kembali ke KARYAWAN:
```sql
UPDATE users SET role = 'KARYAWAN' WHERE role = 'GURU';
```

Lalu revert semua perubahan kode dengan git:
```bash
git revert HEAD
```
