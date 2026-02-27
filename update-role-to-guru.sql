-- ============================================
-- Script: Update KARYAWAN to GURU
-- Description: Update all users with role KARYAWAN to GURU
-- ============================================

-- Step 1: Check current data (before update)
SELECT 
    role, 
    COUNT(*) as total_users,
    STRING_AGG(email, ', ') as emails
FROM users 
GROUP BY role
ORDER BY role;

-- Step 2: Update KARYAWAN to GURU
UPDATE users 
SET role = 'GURU' 
WHERE role = 'KARYAWAN';

-- Step 3: Verify the update (after update)
SELECT 
    role, 
    COUNT(*) as total_users,
    STRING_AGG(email, ', ') as emails
FROM users 
GROUP BY role
ORDER BY role;

-- Step 4: Show all users with their roles
SELECT 
    id,
    email,
    role,
    created_at
FROM users
ORDER BY role, email;
