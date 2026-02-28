-- Fix NIP/NIM Data Migration
-- Move NIM from nip column to nim column for MAHASISWA users

-- Step 1: Check current data (for verification)
SELECT 
    u.id,
    u.email,
    u.role,
    p.nip as "current_nip",
    p.nim as "current_nim"
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
WHERE u.role = 'MAHASISWA'
ORDER BY u.email;

-- Step 2: Move NIM from nip to nim for MAHASISWA users
-- Only move if nim is NULL and nip is NOT NULL
UPDATE profiles p
SET 
    nim = p.nip,
    nip = NULL
FROM users u
WHERE p."userId" = u.id
    AND u.role = 'MAHASISWA'
    AND p.nip IS NOT NULL
    AND p.nim IS NULL;

-- Step 3: Verify the changes
SELECT 
    u.id,
    u.email,
    u.role,
    p.nip as "nip_after",
    p.nim as "nim_after"
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
WHERE u.role = 'MAHASISWA'
ORDER BY u.email;

-- Step 4: Check GURU/KARYAWAN data (should have nip, not nim)
SELECT 
    u.id,
    u.email,
    u.role,
    p.nip,
    p.nim
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
WHERE u.role IN ('GURU', 'KARYAWAN')
ORDER BY u.email;

-- Summary Report
SELECT 
    u.role,
    COUNT(*) as total_users,
    COUNT(p.nip) as has_nip,
    COUNT(p.nim) as has_nim
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
GROUP BY u.role
ORDER BY u.role;
