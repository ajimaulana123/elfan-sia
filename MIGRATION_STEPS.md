# Migration Steps - Add Mahasiswa Fields to Profile

## Pilihan 1: Manual SQL Migration (RECOMMENDED untuk Production)

1. Buka Supabase Dashboard → SQL Editor
2. Copy isi file `migrations/add_mahasiswa_fields_to_profile.sql`
3. Paste dan jalankan di SQL Editor
4. Setelah berhasil, jalankan:
   ```bash
   npx prisma generate
   ```

## Pilihan 2: Prisma Migrate (untuk Development)

Jika Anda yakin dan ini environment development:

```bash
# 1. Backup database terlebih dahulu!

# 2. Jalankan migrate
npx prisma migrate dev --name add_mahasiswa_fields_to_profile

# 3. Jika ada error, reset dan coba lagi
npx prisma migrate reset
npx prisma migrate dev --name add_mahasiswa_fields_to_profile
```

## Pilihan 3: Prisma DB Push (Quick & Dirty - Development Only)

```bash
# Push schema langsung tanpa migration file
npx prisma db push

# Generate Prisma Client
npx prisma generate
```

## Verifikasi Setelah Migration

Jalankan query ini di Supabase SQL Editor untuk memverifikasi:

```sql
-- Check new columns
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'profiles'
AND column_name IN ('nim', 'prodiId', 'angkatan', 'semester', 'statusMahasiswa');

-- Check enum type
SELECT enumlabel 
FROM pg_enum 
JOIN pg_type ON pg_enum.enumtypid = pg_type.oid 
WHERE pg_type.typname = 'StatusMahasiswa';
```

## Rollback (jika diperlukan)

```sql
-- Remove new columns
ALTER TABLE profiles 
DROP COLUMN IF EXISTS nim,
DROP COLUMN IF EXISTS "prodiId",
DROP COLUMN IF EXISTS angkatan,
DROP COLUMN IF EXISTS semester,
DROP COLUMN IF EXISTS "statusMahasiswa";

-- Drop enum
DROP TYPE IF EXISTS "StatusMahasiswa";

-- Restore tanggalMasuk constraint
ALTER TABLE profiles 
ALTER COLUMN "tanggalMasuk" SET NOT NULL;
```
