@echo off
echo ========================================
echo Installing Testing Dependencies
echo ========================================
echo.

echo Installing Jest and Testing Libraries...
call npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @types/jest

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Run tests: npm run test:unit
echo 2. Watch mode: npm run test:unit:watch
echo 3. Coverage: npm run test:unit:coverage
echo.
echo For more info, check:
echo - __tests__/README.md
echo - INSTALL-TESTING.md
echo - TESTING-IMPLEMENTATION-SUMMARY.md
echo.
pause
