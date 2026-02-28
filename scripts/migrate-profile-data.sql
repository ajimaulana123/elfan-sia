)
   OR (u.role = 'MAHASISWA' AND pm.id IS NULL);

-- Step 6: Sample verification
SELECT 'STAFF SAMPLE' as type, ps."namaLengkap", ps.nip, u.email, u.role
FROM profile_staff ps
INNER JOIN users u ON ps."userId" = u.id
LIMIT 3;

SELECT 'MAHASISWA SAMPLE' as type, pm."namaLengkap", pm.nim, u.email, u.role
FROM profile_mahasiswa pm
INNER JOIN users u ON pm."userId" = u.id
LIMIT 3;
g profiles
SELECT 
  u.id, u.email, u.role,
  CASE WHEN p.id IS NOT NULL THEN 'YES' ELSE 'NO' END as has_old,
  CASE 
    WHEN u.role IN ('ADMIN', 'GURU', 'KARYAWAN') AND ps.id IS NOT NULL THEN 'YES'
    WHEN u.role = 'MAHASISWA' AND pm.id IS NOT NULL THEN 'YES'
    ELSE 'NO'
  END as has_new
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
LEFT JOIN profile_staff ps ON u.id = ps."userId"
LEFT JOIN profile_mahasiswa pm ON u.id = pm."userId"
WHERE (u.role IN ('ADMIN', 'GURU', 'KARYAWAN') AND ps.id IS NULL"statusMahasiswa",
  p."createdAt", p."updatedAt"
FROM profiles p
INNER JOIN users u ON p."userId" = u.id
WHERE u.role = 'MAHASISWA'
ON CONFLICT ("userId") DO NOTHING;

-- Step 4: Verify counts
SELECT 
  'AFTER MIGRATION' as status,
  (SELECT COUNT(*) FROM profiles) as old_total,
  (SELECT COUNT(*) FROM profile_staff) as new_staff,
  (SELECT COUNT(*) FROM profile_mahasiswa) as new_mahasiswa,
  (SELECT COUNT(*) FROM profile_staff) + (SELECT COUNT(*) FROM profile_mahasiswa) as new_total;

-- Step 5: Check missin, p."namaLengkap", p.telepon, p.alamat,
  p."tempatLahir", p."tanggalLahir", p."jenisKelamin", p."fotoProfil",
  p.nim, p."prodiId", p.angkatan, p.semester, p. "fotoProfil",
  nim, "prodiId", angkatan, semester, "statusMahasiswa",
  "createdAt", "updatedAt"
)
SELECT 
  p.id, p."userId", p.niksKepegawaian", p."tanggalMasuk", p."tanggalKeluar",
  p."createdAt", p."updatedAt"
FROM profiles p
INNER JOIN users u ON p."userId" = u.id
WHERE u.role IN ('ADMIN', 'GURU', 'KARYAWAN')
ON CONFLICT ("userId") DO NOTHING;

-- Step 3: Copy to profile_mahasiswa
INSERT INTO profile_mahasiswa (
  id, "userId", nik, "namaLengkap", telepon, alamat,
  "tempatLahir", "tanggalLahir", "jenisKelamin",ep 2: Copy to profile_staff
INSERT INTO profile_staff (
  id, "userId", nik, "namaLengkap", telepon, alamat, 
  "tempatLahir", "tanggalLahir", "jenisKelamin", "fotoProfil",
  nip, "gelarDepan", "gelarBelakang", jabatan, 
  "statusKepegawaian", "tanggalMasuk", "tanggalKeluar",
  "createdAt", "updatedAt"
)
SELECT 
  p.id, p."userId", p.nik, p."namaLengkap", p.telepon, p.alamat,
  p."tempatLahir", p."tanggalLahir", p."jenisKelamin", p."fotoProfil",
  p.nip, p."gelarDepan", p."gelarBelakang", p.jabatan,
  p."statu================
-- Date: 2026-02-28
-- Safety: COPIES data, does NOT delete
-- ============================================

-- Step 1: Check current data
SELECT 
  'BEFORE MIGRATION' as status,
  (SELECT COUNT(*) FROM profiles) as total_profiles,
  (SELECT COUNT(*) FROM profiles p INNER JOIN users u ON p."userId" = u.id WHERE u.role IN ('ADMIN', 'GURU', 'KARYAWAN')) as staff_count,
  (SELECT COUNT(*) FROM profiles p INNER JOIN users u ON p."userId" = u.id WHERE u.role = 'MAHASISWA') as mahasiswa_count;

-- St- ============================================
-- MIGRATION: Copy Profile Data to New Tables
-- ============================-