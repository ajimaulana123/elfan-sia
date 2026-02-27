-- ============================================
-- Supabase SQL: Add GURU to Role Enum & Update Data
-- ============================================
-- Copy and paste this entire script to Supabase SQL Editor
-- Then click "RUN" to execute

-- Step 1: Check current enum values
-- This will show you the current Role enum values
SELECT 
    e.enumlabel as role_value
FROM pg_type t 
JOIN pg_enum e ON t.oid = e.enumtypid  
WHERE t.typname = 'Role'
ORDER BY e.enumsortorder;

-- Expected output:
-- ADMIN
-- KARYAWAN
-- MAHASISWA

-- ============================================
-- Step 2: Add GURU to the enum (if not exists)
-- ============================================

-- Check if GURU already exists in enum
DO $$ 
BEGIN
    -- Try to add GURU to enum
    IF NOT EXISTS (
        SELECT 1 FROM pg_enum 
        WHERE enumlabel = 'GURU' 
        AND enumtypid = (SELECT oid FROM pg_type WHERE typname = 'Role')
    ) THEN
        -- Add GURU after ADMIN
        ALTER TYPE "Role" ADD VALUE 'GURU' AFTER 'ADMIN';
        RAISE NOTICE 'GURU added to Role enum';
    ELSE
        RAISE NOTICE 'GURU already exists in Role enum';
    END IF;
END $$;

-- ============================================
-- Step 3: Check current data distribution
-- ============================================

-- Show current role distribution
SELECT 
    role,
    COUNT(*) as total_users,
    STRING_AGG(email, ', ' ORDER BY email) as user_emails
FROM users
GROUP BY role
ORDER BY role;

-- ============================================
-- Step 4: Update KARYAWAN to GURU
-- ============================================

-- Show users that will be updated
SELECT 
    id,
    email,
    role as current_role,
    'GURU' as new_role,
    "createdAt"
FROM users
WHERE role = 'KARYAWAN'
ORDER BY email;

-- Perform the update
UPDATE users 
SET role = 'GURU' 
WHERE role = 'KARYAWAN';

-- Show how many rows were updated
-- (This will be shown in the query result)

-- ============================================
-- Step 5: Verify the update
-- ============================================

-- Check new role distribution
SELECT 
    role,
    COUNT(*) as total_users,
    STRING_AGG(email, ', ' ORDER BY email) as user_emails
FROM users
GROUP BY role
ORDER BY role;

-- Verify no KARYAWAN users remain
SELECT COUNT(*) as remaining_karyawan
FROM users
WHERE role = 'KARYAWAN';
-- Expected: 0

-- Show all GURU users
SELECT 
    id,
    email,
    role,
    "createdAt"
FROM users
WHERE role = 'GURU'
ORDER BY email;

-- ============================================
-- Step 6: Check enum values again
-- ============================================

-- Verify GURU is in the enum
SELECT 
    e.enumlabel as role_value,
    e.enumsortorder as sort_order
FROM pg_type t 
JOIN pg_enum e ON t.oid = e.enumtypid  
WHERE t.typname = 'Role'
ORDER BY e.enumsortorder;

-- Expected output:
-- ADMIN (sort_order: 1)
-- GURU (sort_order: 2)
-- KARYAWAN (sort_order: 3) - will remain in enum but no data
-- MAHASISWA (sort_order: 4)

-- ============================================
-- DONE! ✅
-- ============================================

-- Summary query
SELECT 
    'Total Users' as metric,
    COUNT(*) as value
FROM users
UNION ALL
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
