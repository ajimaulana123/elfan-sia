# 📦 Instalasi Testing Dependencies

Panduan lengkap untuk setup testing environment.

## 🚀 Quick Start

### 1. Install Dependencies

Jalankan command berikut untuk install semua dependencies yang dibutuhkan:

```bash
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @types/jest
```

### 2. Verifikasi Instalasi

Cek apakah dependencies sudah terinstall:

```bash
npm list jest
npm list @testing-library/react
```

### 3. Run Tests

```bash
npm run test:unit
```

## 📋 Dependencies yang Dibutuhkan

### Core Testing
- `jest` - Testing framework
- `jest-environment-jsdom` - DOM environment untuk testing React

### React Testing
- `@testing-library/react` - Testing utilities untuk React
- `@testing-library/jest-dom` - Custom matchers untuk DOM
- `@testing-library/user-event` - Simulate user interactions

### TypeScript Support
- `@types/jest` - TypeScript definitions untuk Jest

## 🔧 Konfigurasi Files

File-file berikut sudah dibuat dan siap digunakan:

### 1. jest.config.js
Konfigurasi utama Jest dengan Next.js integration

### 2. jest.setup.js
Setup mocks untuk:
- Next.js router
- Session management
- Global fetch

### 3. __tests__/
Folder berisi semua test files:
- `api/nilai.test.ts` - 10 tests
- `api/presensi.test.ts` - 21 tests
- `api/perwalian.test.ts` - 9 tests
- `api/catatan-wali.test.ts` - 18 tests
- `utils/validation.test.ts` - 18 tests

**Total: 76 test cases**

## ✅ Verifikasi Setup

### Test 1: Run All Tests
```bash
npm run test:unit
```

Expected output:
```
PASS  __tests__/api/nilai.test.ts
PASS  __tests__/api/presensi.test.ts
PASS  __tests__/api/perwalian.test.ts
PASS  __tests__/api/catatan-wali.test.ts
PASS  __tests__/utils/validation.test.ts

Test Suites: 5 passed, 5 total
Tests:       76 passed, 76 total
```

### Test 2: Coverage Report
```bash
npm run test:unit:coverage
```

Expected output:
```
----------------------|---------|----------|---------|---------|
File                  | % Stmts | % Branch | % Funcs | % Lines |
----------------------|---------|----------|---------|---------|
All files             |   XX.XX |    XX.XX |   XX.XX |   XX.XX |
----------------------|---------|----------|---------|---------|
```

### Test 3: Watch Mode
```bash
npm run test:unit:watch
```

Tests akan re-run otomatis saat ada perubahan file.

## 🎯 NPM Scripts Tersedia

```json
{
  "test:unit": "jest",
  "test:unit:watch": "jest --watch",
  "test:unit:coverage": "jest --coverage",
  "test:unit:verbose": "jest --verbose"
}
```

## 🐛 Troubleshooting

### Error: Cannot find module 'jest'

**Solution:**
```bash
npm install --save-dev jest
```

### Error: Cannot find module '@testing-library/react'

**Solution:**
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

### Error: Jest encountered an unexpected token

**Solution:**
Pastikan `jest.config.js` menggunakan `next/jest`:
```javascript
const nextJest = require('next/jest')
```

### Tests tidak ter-detect

**Solution:**
Pastikan file test menggunakan naming pattern:
- `*.test.ts` atau `*.test.tsx`
- `*.spec.ts` atau `*.spec.tsx`
- Atau di dalam folder `__tests__/`

### Error: Module not found: Can't resolve '@/...'

**Solution:**
Pastikan `moduleNameMapper` di `jest.config.js` sudah benar:
```javascript
moduleNameMapper: {
  '^@/(.*)$': '<rootDir>/$1',
}
```

## 📊 Expected Test Results

Setelah instalasi berhasil, semua 76 tests harus PASS:

### API Tests (58 tests)
- ✅ Nilai API: 10 tests
- ✅ Presensi API: 21 tests
- ✅ Perwalian API: 9 tests
- ✅ Catatan Wali API: 18 tests

### Validation Tests (18 tests)
- ✅ Nilai validation: 3 tests
- ✅ Presensi validation: 3 tests
- ✅ User validation: 3 tests
- ✅ Role & permission: 3 tests
- ✅ Data integrity: 2 tests
- ✅ Business logic: 4 tests

## 🔄 Update Dependencies

Untuk update ke versi terbaru:

```bash
npm update jest @testing-library/react @testing-library/jest-dom
```

## 📚 Next Steps

1. ✅ Install dependencies
2. ✅ Run tests untuk verifikasi
3. ✅ Check coverage report
4. 📝 Tambah tests untuk fitur baru
5. 🔄 Setup CI/CD (GitHub Actions)

## 🚀 CI/CD Integration

Untuk setup GitHub Actions, buat file `.github/workflows/test.yml`:

```yaml
name: Run Unit Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run unit tests
      run: npm run test:unit:coverage
    
    - name: Upload coverage
      uses: codecov/codecov-action@v3
      with:
        files: ./coverage/coverage-final.json
```

## 📞 Support

Jika mengalami masalah:
1. Check dokumentasi di `__tests__/README.md`
2. Review `docs/testing-guru-dosen-wali.md`
3. Check `docs/automated-test-scripts.md`

---

**Status**: ✅ Ready to Install  
**Total Test Cases**: 76  
**Estimated Install Time**: 2-3 minutes
