# Panduan Memperbaiki Data NIP/NIM

## Masalah
Data NIM mahasiswa salah masuk ke kolom `nip` yang seharusnya untuk karyawan/guru.

## Solusi

### Opsi 1: Safe Migration (RECOMMENDED)

1. Buka Supabase Dashboard → SQL Editor
2. Copy isi file `migrations/fix_nip_nim_safe.sql`
3. Paste dan jalankan
4. Script akan:
   - ✅ Backup data ke temporary table
   - ✅ Pindahkan NIM dari kolom `nip` ke `nim` untuk MAHASISWA
   - ✅ Kosongkan kolom `nip` untuk MAHASISWA
   - ✅ Tidak mengubah data GURU/KARYAWAN
   - ✅ Tampilkan laporan verifikasi

### Opsi 2: Quick Fix

Jika Anda yakin, jalankan query ini langsung:

```sql
-- Move NIM to correct column for MAHASISWA
UPDATE profiles p
SET 
    nim = p.nip,
    nip = NULL
FROM users u
WHERE p."userId" = u.id
    AND u.role = 'MAHASISWA'
    AND p.nip IS NOT NULL
    AND p.nim IS NULL;
```

## Verifikasi Setelah Migration

Jalankan query ini untuk memastikan data sudah benar:

```sql
-- Check MAHASISWA (nip should be NULL, nim should have value)
SELECT 
    u.email,
    u.role,
    p.nip,  -- Should be NULL
    p.nim   -- Should have value
FROM users u
INNER JOIN profiles p ON u.id = p."userId"
WHERE u.role = 'MAHASISWA';

-- Check GURU/KARYAWAN (nip should have value, nim should be NULL)
SELECT 
    u.email,
    u.role,
    p.nip,  -- Should have value
    p.nim   -- Should be NULL
FROM users u
INNER JOIN profiles p ON u.id = p."userId"
WHERE u.role IN ('GURU', 'KARYAWAN');
```

## Rollback (jika ada masalah)

Jika menggunakan safe migration dan ada masalah:

```sql
-- Restore from backup
UPDATE profiles p
SET 
    nip = b.nip,
    nim = b.nim
FROM profiles_backup b
WHERE p.id = b.id;
```

## Setelah Selesai

1. Verifikasi data sudah benar
2. Update aplikasi untuk menggunakan kolom yang tepat:
   - MAHASISWA → gunakan `nim`
   - GURU/KARYAWAN → gunakan `nip`
3. Jalankan `npx prisma generate` untuk update Prisma Client

## Expected Result

| Role | nip | nim |
|------|-----|-----|
| MAHASISWA | NULL | "12345678" |
| GURU | "198001012000" | NULL |
| KARYAWAN | "199002022010" | NULL |
| ADMIN | NULL or value | NULL |
