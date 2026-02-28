-- Add mahasiswa fields to profiles table
-- Run this migration in Supabase SQL Editor

-- Add new columns for mahasiswa
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS nim VARCHAR(50) UNIQUE,
ADD COLUMN IF NOT EXISTS "prodiId" UUID,
ADD COLUMN IF NOT EXISTS angkatan VARCHAR(10),
ADD COLUMN IF NOT EXISTS semester INTEGER,
ADD COLUMN IF NOT EXISTS "statusMahasiswa" VARCHAR(20);

-- Make tanggalMasuk nullable (was required before)
ALTER TABLE profiles 
ALTER COLUMN "tanggalMasuk" DROP NOT NULL;

-- Add foreign key constraint for prodiId
ALTER TABLE profiles
ADD CONSTRAINT fk_profiles_prodi 
FOREIGN KEY ("prodiId") REFERENCES prodis(id) 
ON UPDATE NO ACTION 
ON DELETE NO ACTION;

-- Create index for prodiId
CREATE INDEX IF NOT EXISTS idx_profiles_prodi ON profiles("prodiId");

-- Create enum for StatusMahasiswa if not exists
DO $$ BEGIN
    CREATE TYPE "StatusMahasiswa" AS ENUM ('AKTIF', 'CUTI', 'LULUS', 'DO', 'KELUAR');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Update column to use enum type
ALTER TABLE profiles 
ALTER COLUMN "statusMahasiswa" TYPE "StatusMahasiswa" 
USING "statusMahasiswa"::"StatusMahasiswa";

-- Add comments for documentation
COMMENT ON COLUMN profiles.nim IS 'Nomor Induk Mahasiswa - unique identifier for students';
COMMENT ON COLUMN profiles.nip IS 'Nomor Induk Pegawai - unique identifier for staff/teachers';
COMMENT ON COLUMN profiles."prodiId" IS 'Program Studi ID - for students only';
COMMENT ON COLUMN profiles.angkatan IS 'Year of enrollment - for students only';
COMMENT ON COLUMN profiles.semester IS 'Current semester - for students only';
COMMENT ON COLUMN profiles."statusMahasiswa" IS 'Student status - AKTIF, CUTI, LULUS, DO, KELUAR';
