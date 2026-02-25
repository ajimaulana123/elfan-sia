@echo off
echo ========================================
echo Fix Mata Kuliah Setup
echo ========================================
echo.

echo Step 1: Stopping any running processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo.
echo Step 2: Cleaning Prisma cache...
rmdir /s /q node_modules\.prisma 2>nul
rmdir /s /q node_modules\@prisma\client 2>nul

echo.
echo Step 3: Generating Prisma Client...
call npx prisma generate

echo.
echo Step 4: Pushing schema to database...
call npx prisma db push

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Start your development server: npm run dev
echo 2. Login as Admin
echo 3. Go to /dashboard/matakuliah
echo.
pause
