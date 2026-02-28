-- Safe Migration: Fix NIP/NIM Data
-- This script moves NIM from nip column to nim column for MAHASISWA users

-- ============================================
-- STEP 1: BACKUP DATA (Create temporary table)
-- ============================================
CREATE TEMP TABLE profiles_backup AS
SELECT * FROM profiles;

-- Verify backup
SELECT COUNT(*) as backup_count FROM profiles_backup;

-- ============================================
-- STEP 2: CHECK CURRENT STATE
-- ============================================
-- Show MAHASISWA with data in nip column
SELECT 
    u.email,
    u.role,
    p.nip as "wrong_column_nip",
    p.nim as "correct_column_nim"
FROM users u
INNER JOIN profiles p ON u.id = p."userId"
WHERE u.role = 'MAHASISWA' 
    AND p.nip IS NOT NULL;

-- ============================================
-- STEP 3: FIX DATA - Move NIM to correct column
-- ============================================
-- For MAHASISWA: Move nip -> nim
UPDATE profiles p
SET 
    nim = CASE 
        WHEN p.nim IS NULL THEN p.nip  -- Move nip to nim if nim is empty
        ELSE p.nim  -- Keep existing nim
    END,
    nip = NULL  -- Clear nip for mahasiswa
FROM users u
WHERE p."userId" = u.id
    AND u.role = 'MAHASISWA'
    AND p.nip IS NOT NULL;

-- ============================================
-- STEP 4: VERIFY CHANGES
-- ============================================
-- Check MAHASISWA (should have nim, not nip)
SELECT 
    'MAHASISWA' as check_type,
    u.email,
    u.role,
    p.nip as "should_be_null",
    p.nim as "should_have_value"
FROM users u
INNER JOIN profiles p ON u.id = p."userId"
WHERE u.role = 'MAHASISWA'
ORDER BY u.email;

-- Check GURU/KARYAWAN (should have nip, not nim)
SELECT 
    'GURU/KARYAWAN' as check_type,
    u.email,
    u.role,
    p.nip as "should_have_value",
    p.nim as "should_be_null"
FROM users u
INNER JOIN profiles p ON u.id = p."userId"
WHERE u.role IN ('GURU', 'KARYAWAN')
ORDER BY u.email;

-- ============================================
-- STEP 5: SUMMARY REPORT
-- ============================================
SELECT 
    u.role,
    COUNT(*) as total_users,
    COUNT(p.nip) as users_with_nip,
    COUNT(p.nim) as users_with_nim,
    COUNT(CASE WHEN p.nip IS NOT NULL AND p.nim IS NOT NULL THEN 1 END) as users_with_both
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
GROUP BY u.role
ORDER BY u.role;

-- ============================================
-- ROLLBACK (if needed - uncomment to use)
-- ============================================
/*
-- Restore from backup
UPDATE profiles p
SET 
    nip = b.nip,
    nim = b.nim
FROM profiles_backup b
WHERE p.id = b.id;

-- Verify rollback
SELECT 'Rollback completed' as status;
*/

-- ============================================
-- CLEANUP (after verification)
-- ============================================
-- DROP TABLE profiles_backup;
