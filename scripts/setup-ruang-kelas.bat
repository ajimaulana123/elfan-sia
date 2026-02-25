@echo off
echo ========================================
echo Setup Ruang Kelas Management
echo ========================================
echo.

echo Generating Prisma Client...
call npx prisma generate
if %errorlevel% neq 0 (
    echo Failed to generate Prisma client
    pause
    exit /b 1
)

echo.
echo Pushing schema to database...
call npx prisma db push
if %errorlevel% neq 0 (
    echo Failed to push schema
    pause
    exit /b 1
)

echo.
echo ========================================
echo Setup completed successfully!
echo ========================================
echo.
echo You can now access Ruang Kelas management at:
echo http://localhost:3000/dashboard/ruang-kelas
echo.
echo Note: Only ADMIN users can access this feature.
echo.
pause
