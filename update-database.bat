@echo off
REM Script: Update Database KARYAWAN to GURU
REM Usage: Double-click this file or run from command prompt

echo ============================================
echo Update Database: KARYAWAN to GURU
echo ============================================
echo.

echo WARNING: This will update all KARYAWAN users to GURU
echo.
set /p confirm="Are you sure you want to continue? (Y/N): "

if /i not "%confirm%"=="Y" (
    echo.
    echo ❌ Update cancelled by user
    pause
    exit /b 0
)

echo.
echo 📦 Step 1: Generating Prisma Client...
call npx prisma generate
if %errorlevel% neq 0 (
    echo ❌ Failed to generate Prisma Client
    pause
    exit /b 1
)
echo ✅ Prisma Client generated
echo.

echo 🔄 Step 2: Running update script...
call npx tsx scripts/update-role-direct.ts
if %errorlevel% neq 0 (
    echo ❌ Update failed
    pause
    exit /b 1
)
echo.

echo ============================================
echo ✅ Update completed!
echo ============================================
echo.
echo 📝 Next steps:
echo   1. Verify: npx prisma studio
echo   2. Test: npm run dev
echo.
pause
