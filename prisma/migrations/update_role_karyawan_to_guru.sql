-- Migration: Update KARYAWAN role to GURU
-- This script updates existing data in the database

-- Update all users with KARYAWAN role to GURU
UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';

-- Verify the update
-- SELECT role, COUNT(*) as count FROM users GROUP BY role;
