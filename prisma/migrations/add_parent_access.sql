FUNCTION generate_parent_token()
RETURNS VARCHAR(64) AS $$
DECLARE
    token VARCHAR(64);
BEGIN
    token := encode(gen_random_bytes(32), 'hex');
    RETURN token;
END;
$$ LANGUAGE plpgsql;

-- Example: Insert parent access for a student
-- USAGE:
-- INSERT INTO parent_access (siswa_id, nama_orang_tua, hubungan, telepon, email, access_token)
-- VALUES (
--     '[SISWA_USER_ID]',
--     'Budi Santoso',
--     'Ayah',
--     '081234567890',
--     'budi@example.com',
--     generate_parent_token()
-- );
nt_access(id) ON DELETE CASCADE
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_parent_siswa ON parent_access(siswa_id);
CREATE INDEX IF NOT EXISTS idx_parent_token ON parent_access(access_token);
CREATE INDEX IF NOT EXISTS idx_parent_active ON parent_access(is_active);
CREATE INDEX IF NOT EXISTS idx_log_parent ON parent_access_logs(parent_access_id);
CREATE INDEX IF NOT EXISTS idx_log_date ON parent_access_logs(accessed_at);

-- Function to generate secure random token
CREATE OR REPLACE IGN KEY (siswa_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create parent_access_logs table for audit trail
CREATE TABLE IF NOT EXISTS parent_access_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_access_id UUID NOT NULL,
    action VARCHAR(100) NOT NULL, -- view_profile, view_grades, view_attendance, etc.
    ip_address VARCHAR(45),
    user_agent TEXT,
    accessed_at TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_log_parent FOREIGN KEY (parent_access_id) REFERENCES pares (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    siswa_id UUID NOT NULL,
    nama_orang_tua VARCHAR(255) NOT NULL,
    hubungan VARCHAR(50) NOT NULL, -- Ayah, Ibu, Wali
    telepon VARCHAR(20),
    email VARCHAR(255),
    access_token VARCHAR(64) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    last_access_at TIMESTAMP(6),
    created_at TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP(6),
    CONSTRAINT fk_parent_siswa FORE token-based access

-- Create parent_access table
CREATE TABLE IF NOT EXISTS parent_acces-- Migration: Add Parent Access Tables
-- Description: Create tables for parent monitoring with secure