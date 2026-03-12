# 🧪 Unit Testing dengan Jest

Testing suite untuk fitur Guru dan Dosen Wali menggunakan Jest dan React Testing Library.

## 📦 Setup

### 1. Install Dependencies

```bash
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

### 2. Konfigurasi

File konfigurasi sudah tersedia:
- `jest.config.js` - Konfigurasi Jest
- `jest.setup.js` - Setup mocks dan utilities

## 🚀 Menjalankan Tests

### Run All Tests
```bash
npm run test:unit
```

### Watch Mode (Auto-reload saat file berubah)
```bash
npm run test:unit:watch
```

### Coverage Report
```bash
npm run test:unit:coverage
```

### Verbose Output
```bash
npm run test:unit:verbose
```

### Run Specific Test File
```bash
npm run test:unit -- nilai.test.ts
```

## 📁 Struktur Test Files

```
__tests__/
├── api/
│   ├── nilai.test.ts           # 10 test cases untuk Nilai API
│   ├── presensi.test.ts        # 21 test cases untuk Presensi API
│   ├── perwalian.test.ts       # 9 test cases untuk Perwalian API
│   └── catatan-wali.test.ts    # 18 test cases untuk Catatan Wali API
├── utils/
│   └── validation.test.ts      # 18 test cases untuk Validations
└── README.md
```

## 📊 Test Coverage

### Total Test Cases: 76

#### API Tests (58 test cases):
- **Nilai API**: 10 tests
  - GET, POST, PUT, DELETE operations
  - Validation (range 0-100, required fields)
  - Jenis asesmen validation
  
- **Presensi API**: 21 tests
  - CRUD operations
  - Status validation (HADIR, SAKIT, IZIN, ALFA)
  - Duplicate prevention
  - Bulk operations
  - Statistics calculation
  
- **Perwalian API**: 9 tests
  - Dashboard data
  - Siswa overview
  - Nilai per mata kuliah
  - Presensi per mata kuliah
  - Access control (wali kelas only)
  
- **Catatan Wali API**: 18 tests
  - CRUD operations
  - Filter by siswa, kategori, visibility
  - Authorization checks
  - Search and sort functionality

#### Validation Tests (18 test cases):
- Nilai validation (range, grade calculation)
- Presensi validation (status, date format)
- User validation (email, NIM, phone)
- Role & permission checks
- Data integrity checks
- Business logic validation

## ✅ Test Cases Mapping

### Nilai Management (TC-G-006 to TC-G-010)
- ✅ TC-API-004: Create nilai successfully
- ✅ TC-API-005: Validate nilai range
- ✅ TC-API-007: Update nilai
- ✅ TC-API-009: Delete nilai
- ✅ TC-VAL-001: Validate nilai 0-100

### Presensi Management (TC-G-011 to TC-G-015)
- ✅ TC-API-014: Create presensi successfully
- ✅ TC-API-015: Validate status enum
- ✅ TC-API-016: Prevent duplicate presensi
- ✅ TC-API-017: Update presensi status
- ✅ TC-API-020: Bulk create presensi

### Perwalian (TC-DW-001 to TC-DW-009)
- ✅ TC-API-022: Dashboard data for wali kelas
- ✅ TC-API-023: Deny access for non-wali
- ✅ TC-API-025: Siswa overview
- ✅ TC-API-028: Nilai per mata kuliah
- ✅ TC-API-029: Presensi per mata kuliah

### Catatan Wali (TC-DW-006 to TC-DW-009)
- ✅ TC-API-035: Create catatan wali
- ✅ TC-API-039: Update catatan
- ✅ TC-API-042: Delete catatan
- ✅ TC-API-047: Search catatan by keyword

## 🎯 Coverage Target

- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

## 📝 Writing New Tests

### Template untuk Test Baru

```typescript
describe('Feature Name', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('TC-XXX-001: Should do something', () => {
    // Arrange
    const input = { /* test data */ }
    
    // Act
    const result = someFunction(input)
    
    // Assert
    expect(result).toBe(expected)
  })
})
```

### Best Practices

1. ✅ Gunakan descriptive test names
2. ✅ Follow AAA pattern (Arrange, Act, Assert)
3. ✅ Test satu hal per test case
4. ✅ Mock external dependencies
5. ✅ Clean up after tests (afterEach)
6. ✅ Use meaningful assertions

## 🔧 Troubleshooting

### Error: Cannot find module '@testing-library/react'
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

### Error: Jest encountered an unexpected token
Pastikan `jest.config.js` sudah benar dan menggunakan `next/jest`

### Tests tidak ter-detect
Pastikan file test menggunakan pattern:
- `*.test.ts` atau `*.test.tsx`
- `*.spec.ts` atau `*.spec.tsx`
- Atau di dalam folder `__tests__/`

## 📚 Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Next.js Testing](https://nextjs.org/docs/testing)

## 🚨 Important Notes

1. **Playwright vs Jest**:
   - Playwright: E2E testing (user flows)
   - Jest: Unit testing (functions, components)

2. **Mock Data**:
   - Semua tests menggunakan mock data
   - Tidak ada koneksi ke database real
   - Aman untuk di-run kapan saja

3. **CI/CD**:
   - Tests akan run otomatis di GitHub Actions
   - Harus pass sebelum merge ke main branch

## 📞 Support

Jika ada pertanyaan atau issue dengan testing:
1. Check dokumentasi di `docs/testing-guru-dosen-wali.md`
2. Check automated test scripts di `docs/automated-test-scripts.md`
3. Review test files untuk contoh implementasi

---

**Last Updated**: 6 Maret 2026  
**Total Test Cases**: 76  
**Status**: ✅ Ready to Run
