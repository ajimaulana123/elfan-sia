-- ============================================
-- Add 'catatan' column to deskripsi_capaian
-- ============================================

-- Add catatan column (nullable, default null)
ALTER TABLE deskripsi_capaian 
ADD COLUMN IF NOT EXISTS catatan TEXT;

-- Verify the change
SELECT 
  column_name, 
  data_type, 
  is_nullable
FROM information_schema.columns
WHERE table_name = 'deskripsi_capaian'
ORDER BY ordinal_position;

-- Sample update (optional - for testing)
-- UPDATE deskripsi_capaian 
-- SET catatan = 'Catatan tambahan dari guru'
-- WHERE id = 'some-id';
