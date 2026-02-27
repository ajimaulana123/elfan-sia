-- ============================================
-- Supabase SQL: Setup Wali Kelas System
-- ============================================
-- Run this in Supabase SQL Editor

-- ============================================
-- Step 1: Add columns to users table
-- ============================================

-- Add isWaliKelas column
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS "isWaliKelas" BOOLEAN DEFAULT false;

-- Add guruWaliId column (foreign key to users table)
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS "guruWaliId" UUID REFERENCES users(id) ON DELETE SET NULL;

-- ============================================
-- Step 2: Create catatan_wali_kelas table
-- ============================================

CREATE TABLE IF NOT EXISTS catatan_wali_kelas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "siswaId" UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  "guruWaliId" UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kategori VARCHAR(50) NOT NULL,
  judul VARCHAR(255) NOT NULL,
  isi TEXT NOT NULL,
  "isPublic" BOOLEAN DEFAULT true,
  "tahunAjaran" VARCHAR(20),
  semester VARCHAR(50),
  "createdAt" TIMESTAMP DEFAULT NOW(),
  "updatedAt" TIMESTAMP DEFAULT NOW(),
  "deletedAt" TIMESTAMP
);

-- ============================================
-- Step 3: Create indexes for performance
-- ============================================

CREATE INDEX IF NOT EXISTS idx_catatan_siswa 
ON catatan_wali_kelas("siswaId");

CREATE INDEX IF NOT EXISTS idx_catatan_guru_wali 
ON catatan_wali_kelas("guruWaliId");

CREATE INDEX IF NOT EXISTS idx_catatan_kategori 
ON catatan_wali_kelas(kategori);

CREATE INDEX IF NOT EXISTS idx_users_wali_kelas 
ON users("isWaliKelas") WHERE "isWaliKelas" = true;

CREATE INDEX IF NOT EXISTS idx_users_guru_wali 
ON users("guruWaliId") WHERE "guruWaliId" IS NOT NULL;

-- ============================================
-- Step 4: Assign sample guru wali
-- ============================================

-- Set 2 guru sebagai wali kelas
UPDATE users 
SET "isWaliKelas" = true 
WHERE role = 'GURU' 
AND email IN (
  'junaedy.alfan@example.com',
  'atie.aflahah@example.com'
);

-- ============================================
-- Step 5: Assign siswa ke guru wali
-- ============================================

-- Assign 6 siswa ke Ust. Junaedy
UPDATE users 
SET "guruWaliId" = (
  SELECT id FROM users 
  WHERE email = 'junaedy.alfan@example.com' 
  LIMIT 1
)
WHERE role = 'MAHASISWA'
AND email IN (
  'abdullah.revo@example.com',
  'andi.indra@example.com',
  'dzaky.rabbani@example.com',
  'hasbi.bezgy@example.com',
  'ifadus.syahidin@example.com',
  'moh.musa@example.com'
);

-- Assign 6 siswa ke Ustzh. Atie
UPDATE users 
SET "guruWaliId" = (
  SELECT id FROM users 
  WHERE email = 'atie.aflahah@example.com' 
  LIMIT 1
)
WHERE role = 'MAHASISWA'
AND email IN (
  'moh.nauval@example.com',
  'moh.salman@example.com',
  'muh.fikri@example.com',
  'muh.ranaufal@example.com',
  'sayyid.naabih@example.com',
  'alika.gazella@example.com'
);

-- ============================================
-- Step 6: Verify setup
-- ============================================

-- Check guru wali
SELECT 
  u.email,
  u.role,
  u."isWaliKelas",
  p."namaLengkap",
  COUNT(m.id) as jumlah_siswa_perwalian
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
LEFT JOIN users m ON m."guruWaliId" = u.id
WHERE u."isWaliKelas" = true
GROUP BY u.id, u.email, u.role, u."isWaliKelas", p."namaLengkap"
ORDER BY u.email;

-- Check siswa perwalian
SELECT 
  s.email as siswa_email,
  sp."namaLengkap" as siswa_nama,
  g.email as guru_wali_email,
  gp."namaLengkap" as guru_wali_nama
FROM users s
LEFT JOIN profiles sp ON s.id = sp."userId"
LEFT JOIN users g ON s."guruWaliId" = g.id
LEFT JOIN profiles gp ON g.id = gp."userId"
WHERE s.role = 'MAHASISWA' 
AND s."guruWaliId" IS NOT NULL
ORDER BY g.email, s.email;

-- Summary
SELECT 
  'Total Guru Wali' as metric,
  COUNT(*) as value
FROM users
WHERE "isWaliKelas" = true
UNION ALL
SELECT 
  'Total Siswa Punya Wali',
  COUNT(*)
FROM users
WHERE role = 'MAHASISWA' AND "guruWaliId" IS NOT NULL
UNION ALL
SELECT 
  'Total Siswa Belum Punya Wali',
  COUNT(*)
FROM users
WHERE role = 'MAHASISWA' AND "guruWaliId" IS NULL;

-- ============================================
-- DONE! ✅
-- ============================================

-- Expected Results:
-- - 2 guru wali (Junaedy & Atie)
-- - 12 siswa sudah punya wali
-- - 5 siswa belum punya wali
-- - Table catatan_wali_kelas created
-- - Indexes created
