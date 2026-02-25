@echo off
echo ========================================
echo Update Foto Profil Schema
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
echo Update Complete!
echo ========================================
echo.
echo Perubahan:
echo - Foto profil sekarang menggunakan upload file
echo - File disimpan sebagai base64 di database
echo - Maksimal ukuran file: 2MB
echo - Format: JPG, PNG, GIF
echo.
echo Next steps:
echo 1. Start your development server: npm run dev
echo 2. Test upload foto di halaman Profile atau User Management
echo.
pause
