-- ============================================
-- SIMPLE VERSION: Supabase SQL Update
-- ============================================
-- Run each section one by one in Supabase SQL Editor

-- ============================================
-- SECTION 1: Add GURU to enum
-- ============================================
-- Copy and run this first:

ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'GURU';

-- ============================================
-- SECTION 2: Check current data
-- ============================================
-- Copy and run this to see current data:

SELECT role, COUNT(*) as total 
FROM users 
GROUP BY role;

-- ============================================
-- SECTION 3: Update KARYAWAN to GURU
-- ============================================
-- Copy and run this to update:

UPDATE users 
SET role = 'GURU' 
WHERE role = 'KARYAWAN';

-- ============================================
-- SECTION 4: Verify update
-- ============================================
-- Copy and run this to verify:

SELECT role, COUNT(*) as total 
FROM users 
GROUP BY role;

-- Expected result:
-- ADMIN: 1
-- GURU: 12 (updated from KARYAWAN)
-- MAHASISWA: 17

-- ============================================
-- DONE! ✅
-- ============================================
