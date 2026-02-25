@echo off
echo ========================================
echo Setup Makul Ajar Feature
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
echo Fitur Makul Ajar telah ditambahkan:
echo - Menu "Makul Ajar" untuk KARYAWAN dan ADMIN
echo - Menampilkan daftar mata kuliah yang diampu
echo - Menampilkan jumlah siswa
echo - Menampilkan semester/siklus dwi wulan
echo - Button detail untuk melihat informasi lengkap
echo.
echo Next steps:
echo 1. Start your development server: npm run dev
echo 2. Login sebagai KARYAWAN atau ADMIN
echo 3. Klik menu "Makul Ajar" di sidebar
echo.
echo CATATAN: Data pengajaran masih kosong.
echo Admin perlu menambahkan data pengajaran melalui database atau API.
echo.
pause
