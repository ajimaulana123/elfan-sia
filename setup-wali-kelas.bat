@echo off
echo ========================================
echo Setup Wali Kelas System
echo ========================================
echo.

echo LANGKAH 1: Pastikan SQL script sudah dijalankan di Supabase!
echo File: supabase-wali-kelas-setup.sql
echo.
echo Sudah dijalankan? (Y/N)
set /p confirm=

if /i "%confirm%" NEQ "Y" (
    echo.
    echo Silakan jalankan SQL script dulu di Supabase SQL Editor
    echo Buka: https://supabase.com/dashboard
    echo.
    pause
    exit /b
)

echo.
echo ========================================
echo LANGKAH 2: Sync Prisma dengan Database
echo ========================================
echo.

call npx prisma db pull

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Prisma db pull gagal!
    echo Pastikan:
    echo 1. SQL script sudah dijalankan di Supabase
    echo 2. File .env sudah benar (DATABASE_URL dan DIRECT_URL)
    echo 3. Koneksi internet stabil
    echo.
    pause
    exit /b
)

echo.
echo ========================================
echo LANGKAH 3: Generate Prisma Client
echo ========================================
echo.

call npx prisma generate

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Prisma generate gagal!
    echo.
    pause
    exit /b
)

echo.
echo ========================================
echo SUKSES! Setup Wali Kelas Selesai
echo ========================================
echo.
echo Langkah selanjutnya:
echo 1. Restart development server: bun run dev
echo 2. Buka browser: http://localhost:3000
echo 3. Login sebagai Admin
echo 4. Klik menu "Manajemen Wali Kelas"
echo.
echo Guru Wali yang sudah di-assign:
echo - junaedy.alfan@example.com (6 siswa)
echo - atie.aflahah@example.com (6 siswa)
echo.
pause
