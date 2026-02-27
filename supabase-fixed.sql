ALL
SELECT 
    'ADMIN Users',
    COUNT(*)
FROM users
WHERE role = 'ADMIN'
UNION ALL
SELECT 
    'GURU Users',
    COUNT(*)
FROM users
WHERE role = 'GURU'
UNION ALL
SELECT 
    'KARYAWAN Users (should be 0)',
    COUNT(*)
FROM users
WHERE role = 'KARYAWAN'
UNION ALL
SELECT 
    'MAHASISWA Users',
    COUNT(*)
FROM users
WHERE role = 'MAHASISWA';
LECT COUNT(*) as remaining_karyawan
FROM users
WHERE role = 'KARYAWAN';

-- Expected: 0

-- ============================================
-- SECTION 7: Show all GURU users
-- ============================================

SELECT 
    id,
    email,
    role,
    "createdAt"
FROM users
WHERE role = 'GURU'
ORDER BY email;

-- ============================================
-- DONE! ✅
-- ============================================

-- Summary
SELECT 
    'Total Users' as metric,
    COUNT(*) as value
FROM users
UNION  Expected output:
-- ADMIN: 1
-- GURU: 12 (updated from KARYAWAN)
-- MAHASISWA: 17

-- ============================================
-- SECTION 6: Verify no KARYAWAN remains
-- ============================================

SErify the update
-- ============================================

SELECT 
    role,
    COUNT(*) as total_users
FROM users
GROUP BY role
ORDER BY role;

--
WHERE role = 'KARYAWAN';

-- Expected: 12 rows affected

-- ============================================
-- SECTION 5: Ve================
-- SECTION 4: Update KARYAWAN to GURU
-- ============================================

UPDATE users 
SET role = 'GURU' ,
    role as current_role,
    'GURU' as new_role
FROM users
WHERE role = 'KARYAWAN'
ORDER BY email;

-- =============================
-- SECTION 3: Show users that will be updated
-- ============================================

SELECT 
    id,
    emailRYAWAN: 12
-- MAHASISWA: 17

-- ===========================================(*) as total_users
FROM users
GROUP BY role
ORDER BY role;

-- Expected output:
-- ADMIN: 1
-- KAON 2: Check current data
-- ============================================

SELECT 
    role,
    COUNT"Role" ADD VALUE IF NOT EXISTS 'GURU';

-- ============================================
-- SECTI===================

ALTER TYPE ECTION 1: Add GURU to enum
-- ========================================
-- Run each section one by one

-- ============================================
-- S==========RYAWAN to GURU (FIXED)
-- ====================================
-- SUPABASE SQL: Update KA-- ===========================