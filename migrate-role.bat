@echo off
REM Migration Script: KARYAWAN → GURU
REM This script automates the migration process for Windows

echo 🚀 Starting Role Migration: KARYAWAN → GURU
echo ============================================
echo.

REM Step 1: Generate Prisma Client
echo 📦 Step 1: Generating Prisma Client...
call npx prisma generate
if %errorlevel% neq 0 (
    echo ❌ Failed to generate Prisma Client
    exit /b 1
)
echo ✅ Prisma Client generated successfully
echo.

REM Step 2: Create Migration
echo 🔄 Step 2: Creating migration...
call npx prisma migrate dev --name change_karyawan_to_guru
if %errorlevel% neq 0 (
    echo ❌ Failed to create migration
    exit /b 1
)
echo ✅ Migration created successfully
echo.

REM Step 3: Update existing data
echo 📝 Step 3: Updating existing data...
echo Please run this SQL manually in your database:
echo.
echo UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';
echo.
echo Or open Prisma Studio to update manually:
echo npx prisma studio
echo.

REM Step 4: Verification
echo ✅ Migration steps completed!
echo.
echo 📋 Next steps:
echo 1. Update existing data using SQL or Prisma Studio
echo 2. Verify changes: npx prisma studio
echo 3. Test application: npm run dev
echo.
echo 📖 For detailed guide, see: MIGRATION_GUIDE.md
