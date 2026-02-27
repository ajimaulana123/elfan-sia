-- Insert Presensi Data for Programming Course
-- Data from attendance table with 16 students and 20 sessions
-- Legend: 0=SAKIT, 1=HADIR, 2=IZIN, 3=ALFA

-- First, get the IDs we need (adjust these queries based on your actual data)
-- You need to replace these with actual UUIDs from your database

-- Get mata kuliah Programming ID
-- SELECT id FROM mata_kuliah WHERE nama = 'Programming';

-- Get guru ID who teaches Programming
-- SELECT id FROM users WHERE role = 'GURU' AND email = 'your-guru-email@example.com';

-- Get student IDs by NIM
-- SELECT id, email FROM users WHERE role = 'MAHASISWA';

-- ============================================
-- VARIABLES TO REPLACE:
-- @GURU_ID = UUID of the teacher
-- @MAKUL_ID = UUID of Programming course
-- @STUDENT_IDs = UUIDs of each student by NIM
-- ============================================

-- Student 1: Abdullah Revo Al-Haris (NIM: 25.15.00214)
-- Assuming student UUID: replace with actual
DO $$
DECLARE
    v_guru_id UUID;
    v_makul_id UUID;
    v_siswa_id UUID;
BEGIN
    -- Get IDs (you need to adjust these based on your actual data)
    SELECT id INTO v_makul_id FROM mata_kuliah WHERE nama = 'Programming' LIMIT 1;
    -- SELECT id INTO v_guru_id FROM users WHERE email = 'guru@example.com' AND role = 'GURU';
    
    -- If you don't have the IDs yet, you can hardcode them here:
    -- v_guru_id := 'your-guru-uuid-here'::UUID;
    -- v_makul_id := 'your-makul-uuid-here'::UUID;
    
    RAISE NOTICE 'Mata Kuliah ID: %', v_makul_id;
    RAISE NOTICE 'Please set v_guru_id manually in the script';
END $$;

-- ============================================
-- MANUAL INSERT STATEMENTS
-- Replace the UUIDs below with actual values from your database
-- ============================================

-- BEFORE RUNNING: Replace 'YOUR_GURU_EMAIL@example.com' with actual guru email
-- The script will automatically fetch guru_id and makul_id

-- Abdullah Revo Al-Haris (25.15.00214)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") VALUES
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-11', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-12', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-13', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-18', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-19', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-20', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-02', 'ALFA', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-03', 'ALFA', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-08', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-09', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-15', 'ALFA', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-22', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-23', 'ALFA', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-24', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-29', 'SAKIT', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-30', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-31', 'ALFA', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-02-06', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-02-05', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00214'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-02-07', 'ALFA', NOW(), NOW());

-- Andi Indra Prasetya (25.15.00215)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") VALUES
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-11', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-12', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-13', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-18', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-19', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-20', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-02', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-03', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-08', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-09', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-15', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-22', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-23', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-24', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-29', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-30', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-31', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-02-06', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-02-05', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00215'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-02-07', 'HADIR', NOW(), NOW());

-- Dzaky Rabbani (25.15.00216)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") VALUES
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-11', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-12', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-13', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-18', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-19', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2024-12-20', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-02', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-03', 'ALFA', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-08', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-09', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-15', 'ALFA', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-22', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-23', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-24', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-29', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-30', 'ALFA', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-01-31', 'ALFA', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-02-06', 'IZIN', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-02-05', 'HADIR', NOW(), NOW()),
(gen_random_uuid(), (SELECT id FROM users u JOIN profiles p ON u.id = p."userId" WHERE p.nip = '25.15.00216'), (SELECT id FROM users WHERE email = 'YOUR_GURU_EMAIL@example.com'), (SELECT id FROM mata_kuliah WHERE nama = 'Programming'), '2025-02-07', 'HADIR', NOW(), NOW());

