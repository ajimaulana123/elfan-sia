-- Add performance indexes to improve query speed
-- Run this manually in your database

-- User table indexes
CREATE INDEX IF NOT EXISTS "users_guruWaliId_idx" ON "users"("guruWaliId");
CREATE INDEX IF NOT EXISTS "users_role_idx" ON "users"("role");

-- Nilai table indexes
CREATE INDEX IF NOT EXISTS "nilai_siswaId_idx" ON "nilai"("siswaId");
CREATE INDEX IF NOT EXISTS "nilai_mataKuliahId_idx" ON "nilai"("mataKuliahId");
CREATE INDEX IF NOT EXISTS "nilai_guruId_idx" ON "nilai"("guruId");

-- Presensi table indexes
CREATE INDEX IF NOT EXISTS "presensi_siswaId_idx" ON "presensi"("siswaId");
CREATE INDEX IF NOT EXISTS "presensi_mataKuliahId_idx" ON "presensi"("mataKuliahId");
CREATE INDEX IF NOT EXISTS "presensi_tanggal_idx" ON "presensi"("tanggal");
CREATE INDEX IF NOT EXISTS "presensi_guruId_idx" ON "presensi"("guruId");

-- DeskripsiCapaian table indexes
CREATE INDEX IF NOT EXISTS "deskripsi_capaian_siswaId_idx" ON "deskripsi_capaian"("siswaId");
CREATE INDEX IF NOT EXISTS "deskripsi_capaian_mataKuliahId_idx" ON "deskripsi_capaian"("mataKuliahId");
