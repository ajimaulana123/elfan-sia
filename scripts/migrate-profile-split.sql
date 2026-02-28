- 2. If all looks good, update application code
-- 3. Test thoroughly before removing old 'profiles' table
-- ============================================
ple records
SELECT 
  'STAFF SAMPLE' as type,
  ps."namaLengkap",
  ps.nip,
  u.email,
  u.role
FROM profile_staff ps
INNER JOIN users u ON ps."userId" = u.id
LIMIT 5;

SELECT 
  'MAHASISWA SAMPLE' as type,
  pm."namaLengkap",
  pm.nim,
  u.email,
  u.role
FROM profile_mahasiswa pm
INNER JOIN users u ON pm."userId" = u.id
LIMIT 5;

-- ============================================
-- MIGRATION COMPLETE
-- ============================================
-- Next Steps:
-- 1. Review the verification queries above
-_profile,
  CASE 
    WHEN u.role IN ('ADMIN', 'GURU', 'KARYAWAN') AND ps.id IS NOT NULL THEN 'YES'
    WHEN u.role = 'MAHASISWA' AND pm.id IS NOT NULL THEN 'YES'
    ELSE 'NO'
  END as has_new_profile
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
LEFT JOIN profile_staff ps ON u.id = ps."userId"
LEFT JOIN profile_mahasiswa pm ON u.id = pm."userId"
WHERE (u.role IN ('ADMIN', 'GURU', 'KARYAWAN') AND ps.id IS NULL)
   OR (u.role = 'MAHASISWA' AND pm.id IS NULL);

-- Step 6: Verify data integrity - check sam
-- Step 4: Verify migration success
SELECT 
  'AFTER MIGRATION' as status,
  (SELECT COUNT(*) FROM profiles) as old_total_profiles,
  (SELECT COUNT(*) FROM profile_staff) as new_staff_count,
  (SELECT COUNT(*) FROM profile_mahasiswa) as new_mahasiswa_count,
  (SELECT COUNT(*) FROM profile_staff) + (SELECT COUNT(*) FROM profile_mahasiswa) as new_total_count;

-- Step 5: Check for any missing profiles
SELECT 
  u.id, 
  u.email, 
  u.role,
  CASE 
    WHEN p.id IS NOT NULL THEN 'YES'
    ELSE 'NO'
  END as has_old
  "fotoProfil",
  nim, 
  "prodiId", 
  angkatan, 
  semester, 
  "statusMahasiswa",
  "createdAt", 
  "updatedAt"
)
SELECT 
  p.id, 
  p."userId", 
  p.nik, 
  p."namaLengkap", 
  p.telepon, 
  p.alamat,
  p."tempatLahir", 
  p."tanggalLahir", 
  p."jenisKelamin", 
  p."fotoProfil",
  p.nim, 
  p."prodiId", 
  p.angkatan, 
  p.semester, 
  p."statusMahasiswa",
  p."createdAt", 
  p."updatedAt"
FROM profiles p
INNER JOIN users u ON p."userId" = u.id
WHERE u.role = 'MAHASISWA'
ON CONFLICT ("userId") DO NOTHING;
",
  p.nip, 
  p."gelarDepan", 
  p."gelarBelakang", 
  p.jabatan,
  p."statusKepegawaian", 
  p."tanggalMasuk", 
  p."tanggalKeluar",
  p."createdAt", 
  p."updatedAt"
FROM profiles p
INNER JOIN users u ON p."userId" = u.id
WHERE u.role IN ('ADMIN', 'GURU', 'KARYAWAN')
ON CONFLICT ("userId") DO NOTHING;

-- Step 3: Copy data to profile_mahasiswa (for MAHASISWA)
INSERT INTO profile_mahasiswa (
  id, 
  "userId", 
  nik, 
  "namaLengkap", 
  telepon, 
  alamat,
  "tempatLahir", 
  "tanggalLahir", 
  "jenisKelamin", ff (for ADMIN, GURU, KARYAWAN)
INSERT INTO profile_staff (
  id, 
  "userId", 
  nik, 
  "namaLengkap", 
  telepon, 
  alamat, 
  "tempatLahir", 
  "tanggalLahir", 
  "jenisKelamin", 
  "fotoProfil",
  nip, 
  "gelarDepan", 
  "gelarBelakang", 
  jabatan, 
  "statusKepegawaian", 
  "tanggalMasuk", 
  "tanggalKeluar",
  "createdAt", 
  "updatedAt"
)
SELECT 
  p.id, 
  p."userId", 
  p.nik, 
  p."namaLengkap", 
  p.telepon, 
  p.alamat,
  p."tempatLahir", 
  p."tanggalLahir", 
  p."jenisKelamin", 
  p."fotoProfil delete anything
-- Date: 2026-02-28
-- ============================================

-- Step 1: Verify current data counts
SELECT 
  'BEFORE MIGRATION' as status,
  (SELECT COUNT(*) FROM profiles) as total_profiles,
  (SELECT COUNT(*) FROM profiles p INNER JOIN users u ON p."userId" = u.id WHERE u.role IN ('ADMIN', 'GURU', 'KARYAWAN')) as staff_profiles,
  (SELECT COUNT(*) FROM profiles p INNER JOIN users u ON p."userId" = u.id WHERE u.role = 'MAHASISWA') as mahasiswa_profiles;

-- Step 2: Copy data to profile_staa from 'profiles' to 'profile_staff' and 'profile_mahasiswa'
-- Safety: This script COPIES data, does note Table
-- ============================================
-- Purpose: Copy datATION SCRIPT: Split Profil==============================
-- MIGR-- ==============