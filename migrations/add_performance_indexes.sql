-- Add indexes for better query performance

-- Index for perwalian queries (guru wali filtering)
CREATE INDEX IF NOT EXISTS idx_user_guru_wali_id ON users("guruWaliId") WHERE "guruWaliId" IS NOT NULL;

-- Index for role-based queries
CREATE INDEX IF NOT EXISTS idx_user_role ON users(role);

-- Index for nilai queries by siswa
CREATE INDEX IF NOT EXISTS idx_nilai_siswa_id ON nilai("siswaId") WHERE "deletedAt" IS NULL;

-- Index for presensi queries by siswa
CREATE INDEX IF NOT EXISTS idx_presensi_siswa_id ON presensi("siswaId") WHERE "deletedAt" IS NULL;

-- Index for presensi status aggregation
CREATE INDEX IF NOT EXISTS idx_presensi_siswa_status ON presensi("siswaId", status) WHERE "deletedAt" IS NULL;

-- Index for deskripsi capaian queries
CREATE INDEX IF NOT EXISTS idx_deskripsi_siswa_id ON deskripsi_capaian("siswaId");

-- Index for catatan wali queries
CREATE INDEX IF NOT EXISTS idx_catatan_guru_wali_id ON catatan_wali_kelas("guruWaliId") WHERE "deletedAt" IS NULL;

-- Index for catatan by date (for monthly counts)
CREATE INDEX IF NOT EXISTS idx_catatan_created_at ON catatan_wali_kelas("createdAt") WHERE "deletedAt" IS NULL;

-- Composite index for catatan filtering
CREATE INDEX IF NOT EXISTS idx_catatan_guru_siswa ON catatan_wali_kelas("guruWaliId", "siswaId") WHERE "deletedAt" IS NULL;
