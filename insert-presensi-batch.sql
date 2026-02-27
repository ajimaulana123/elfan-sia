-- Batch Insert Presensi Programming
-- Abdullah Revo Al-Haris (25.15.00214)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'ALFA'), ('2025-01-03', 'ALFA'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'ALFA'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'ALFA'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'SAKIT'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'ALFA'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'ALFA')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00214';

-- Andi Indra Prasetya (25.15.00215)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00215';

-- Dzaky Rabbani (25.15.00216)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'ALFA'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'ALFA'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'ALFA'), ('2025-01-31', 'ALFA'), ('2025-02-06', 'IZIN'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00216';

-- Hasbi Bezgy Nur (25.15.00217)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'IZIN'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'IZIN'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'SAKIT'),
  ('2025-01-30', 'ALFA'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'IZIN')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00217';

-- Ifadus Syahidin F.H. El Maududy (25.15.00218)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'SAKIT'),
  ('2025-01-23', 'SAKIT'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00218';

-- Moh. Musa Kholief S. (25.15.00219)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'SAKIT'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'ALFA'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'ALFA'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'IZIN')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00219';

-- Moh. Nauval Alaudin (25.15.00220)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'IZIN'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00220';

-- Moh. Salman Alfarizi (25.15.00221)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'SAKIT'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'ALFA'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'ALFA'), ('2025-01-22', 'SAKIT'),
  ('2025-01-23', 'SAKIT'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'ALFA'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'SAKIT'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00221';

-- Muh. Fikri Arsyad (25.15.00222)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'SAKIT'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'SAKIT'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'SAKIT'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'SAKIT'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00222';

-- Muh. Kanautal Fajri (25.15.00223)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'ALFA'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'ALFA'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00223';

-- Sayyid Naabih Musyaffa (25.15.00224)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'SAKIT'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.15.00224';

-- Alika Gazella Putri Istimaz (25.06.00212)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'SAKIT'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'SAKIT'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'SAKIT'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.06.00212';

-- Najwa Aulia Sassykirana (25.06.00213)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'SAKIT'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.06.00213';

-- Nilna Armina (25.06.00214)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'HADIR'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'HADIR'), ('2025-02-07', 'HADIR')
) AS dates(tanggal, status)
WHERE p.nip = '25.06.00214';

-- Nusaiba Zakiyah (25.06.00215)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'HADIR'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'SAKIT'), ('2024-12-19', 'SAKIT'), ('2024-12-20', 'SAKIT'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'SAKIT'), ('2025-01-15', 'HADIR'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'IZIN'), ('2025-01-31', 'HADIR'), ('2025-02-06', 'HADIR'),
  ('2025-02-05', 'SAKIT'), ('2025-02-07', 'SAKIT')
) AS dates(tanggal, status)
WHERE p.nip = '25.06.00215';

-- Rif'ah Syamilah (25.06.00216)
INSERT INTO presensi (id, "siswaId", "guruId", "mataKuliahId", tanggal, status, "createdAt", "updatedAt") 
SELECT 
  gen_random_uuid(), u.id,
  (SELECT id FROM users WHERE email = 'haqqi.alfath@example.com'),
  (SELECT id FROM mata_kuliah WHERE nama = 'Programming'),
  dates.tanggal, dates.status::"StatusPresensi", NOW(), NOW()
FROM users u 
JOIN profiles p ON u.id = p."userId"
CROSS JOIN (VALUES
  ('2024-12-11', 'SAKIT'), ('2024-12-12', 'HADIR'), ('2024-12-13', 'HADIR'),
  ('2024-12-18', 'HADIR'), ('2024-12-19', 'HADIR'), ('2024-12-20', 'HADIR'),
  ('2025-01-02', 'HADIR'), ('2025-01-03', 'HADIR'), ('2025-01-08', 'HADIR'),
  ('2025-01-09', 'HADIR'), ('2025-01-15', 'SAKIT'), ('2025-01-22', 'HADIR'),
  ('2025-01-23', 'HADIR'), ('2025-01-24', 'HADIR'), ('2025-01-29', 'HADIR'),
  ('2025-01-30', 'IZIN'), ('2025-01-31', 'SAKIT'), ('2025-02-06', 'IZIN'),
  ('2025-02-05', 'IZIN'), ('2025-02-07', 'IZIN')
) AS dates(tanggal, status)
WHERE p.nip = '25.06.00216';
