-- Generate presensi data dari 1 Des 2025 - 31 Jan 2026
-- Total working days (Mon-Fri): 62 hari
-- Data disesuaikan dengan jumlah kehadiran yang dikirimkan

-- Siswa 1: Abdullah Revo Al-Haris (25.15.00214) - Hadir: 13, Sakit: 1, Izin: 0, Alfa: 6
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 13 THEN 'HADIR'::\"StatusPresensi\"
    WHEN rn = 14 THEN 'SAKIT'::\"StatusPresensi\"
    ELSE 'ALFA'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00214'
ON CONFLICT DO NOTHING;

-- Siswa 2: Andi Indra Prasetya (25.15.00215) - Hadir: 19, Sakit: 0, Izin: 0, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  'HADIR'::\"StatusPresensi\",
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00215' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 3: Dzaky Rabbani (25.15.00216) - Hadir: 14, Sakit: 0, Izin: 1, Alfa: 4
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 14 THEN 'HADIR'::\"StatusPresensi\"
    WHEN rn = 15 THEN 'IZIN'::\"StatusPresensi\"
    ELSE 'ALFA'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00216' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 4: Hasbi Bezgy Nur (25.15.00217) - Hadir: 15, Sakit: 1, Izin: 3, Alfa: 1
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 15 THEN 'HADIR'::\"StatusPresensi\"
    WHEN rn = 16 THEN 'SAKIT'::\"StatusPresensi\"
    WHEN rn <= 18 THEN 'IZIN'::\"StatusPresensi\"
    ELSE 'ALFA'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00217' AND wd.rn <= 20
ON CONFLICT DO NOTHING;

-- Siswa 5: Ifadus Syahidin F.H. El Maududy (25.15.00218) - Hadir: 17, Sakit: 2, Izin: 0, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 17 THEN 'HADIR'::\"StatusPresensi\"
    ELSE 'SAKIT'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00218' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 6: Moh. Musa Kholief S (25.15.00219) - Hadir: 16, Sakit: 1, Izin: 1, Alfa: 2
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 16 THEN 'HADIR'::\"StatusPresensi\"
    WHEN rn = 17 THEN 'SAKIT'::\"StatusPresensi\"
    WHEN rn = 18 THEN 'IZIN'::\"StatusPresensi\"
    ELSE 'ALFA'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00219' AND wd.rn <= 20
ON CONFLICT DO NOTHING;

-- Siswa 7: Moh. Nauval Alaudin (25.15.00220) - Hadir: 18, Sakit: 0, Izin: 1, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 18 THEN 'HADIR'::\"StatusPresensi\"
    ELSE 'IZIN'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00220' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 8: Moh. Salman Alfariyi (25.15.00221) - Hadir: 12, Sakit: 4, Izin: 0, Alfa: 3
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 12 THEN 'HADIR'::\"StatusPresensi\"
    WHEN rn <= 16 THEN 'SAKIT'::\"StatusPresensi\"
    ELSE 'ALFA'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00221' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 9: Muh. Fikri Arsyad (25.15.00222) - Hadir: 15, Sakit: 4, Izin: 0, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 15 THEN 'HADIR'::\"StatusPresensi\"
    ELSE 'SAKIT'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00222' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 10: Muh. Ranaufal Fajri (25.15.00223) - Hadir: 17, Sakit: 0, Izin: 0, Alfa: 2
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 17 THEN 'HADIR'::\"StatusPresensi\"
    ELSE 'ALFA'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00223' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 11: Sayid Naabih Musyaffa (25.15.00224) - Hadir: 18, Sakit: 1, Izin: 0, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 18 THEN 'HADIR'::\"StatusPresensi\"
    ELSE 'SAKIT'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00224' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 12: Alika Gazella Putri Istimaz (25.15.00225) - Hadir: 16, Sakit: 3, Izin: 0, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 16 THEN 'HADIR'::\"StatusPresensi\"
    ELSE 'SAKIT'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00225' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 13: Najwa Aulia Sassykirana (25.15.00226) - Hadir: 18, Sakit: 1, Izin: 0, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 18 THEN 'HADIR'::\"StatusPresensi\"
    ELSE 'SAKIT'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00226' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 14: Nilna Armina (25.15.00227) - Hadir: 19, Sakit: 0, Izin: 0, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  'HADIR'::\"StatusPresensi\",
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00227' AND wd.rn <= 19
ON CONFLICT DO NOTHING;

-- Siswa 15: Nusaiba Zakiyah (25.15.00228) - Hadir: 13, Sakit: 6, Izin: 1, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 13 THEN 'HADIR'::\"StatusPresensi\"
    WHEN rn <= 19 THEN 'SAKIT'::\"StatusPresensi\"
    ELSE 'IZIN'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00228' AND wd.rn <= 20
ON CONFLICT DO NOTHING;

-- Siswa 16: Rif'ah Syamilah (25.15.00229) - Hadir: 13, Sakit: 3, Izin: 4, Alfa: 0
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  wd.tanggal,
  CASE 
    WHEN rn <= 13 THEN 'HADIR'::\"StatusPresensi\"
    WHEN rn <= 16 THEN 'SAKIT'::\"StatusPresensi\"
    ELSE 'IZIN'::\"StatusPresensi\"
  END,
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
CROSS JOIN (
  SELECT generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date as tanggal,
         ROW_NUMBER() OVER (ORDER BY generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) as rn
  WHERE EXTRACT(DOW FROM generate_series('2025-12-01'::date, '2026-01-31'::date, '1 day'::interval)::date) NOT IN (0, 6)
) wd
WHERE pm.nim = '25.15.00229' AND wd.rn <= 20
ON CONFLICT DO NOTHING;
