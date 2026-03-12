# 🚀 Testing Quick Reference

Panduan cepat untuk menjalankan tests.

## ⚡ Quick Commands

```bash
# Install dependencies (run once)
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @types/jest

# Run all tests
npm run test:unit

# Watch mode (auto-reload)
npm run test:unit:watch

# Coverage report
npm run test:unit:coverage

# Verbose output
npm run test:unit:verbose

# Run specific test file
npm run test:unit -- nilai.test.ts
```

## 📊 Test Statistics

| Category | Tests | Status |
|----------|-------|--------|
| Nilai API | 10 | ✅ Ready |
| Presensi API | 21 | ✅ Ready |
| Perwalian API | 9 | ✅ Ready |
| Catatan Wali API | 18 | ✅ Ready |
| Validation Utils | 18 | ✅ Ready |
| **TOTAL** | **76** | **✅ Ready** |

## 📁 Test Files Location

```
__tests__/
├── api/
│   ├── nilai.test.ts           # 10 tests
│   ├── presensi.test.ts        # 21 tests
│   ├── perwalian.test.ts       # 9 tests
│   └── catatan-wali.test.ts    # 18 tests
└── utils/
    └── validation.test.ts      # 18 tests
```

## 🎯 What's Tested

### ✅ Nilai Management
- CRUD operations
- Validation (0-100 range)
- Jenis asesmen (FORMATIF, KOMPETENSI, PORTOFOLIO)
- Required fields

### ✅ Presensi Management
- CRUD operations
- Status validation (HADIR, SAKIT, IZIN, ALFA)
- Duplicate prevention
- Bulk operations
- Statistics calculation

### ✅ Perwalian Features
- Dashboard data
- Access control (wali kelas only)
- Siswa overview
- Nilai & presensi per mata kuliah
- Average calculations

### ✅ Catatan Wali
- CRUD operations
- Filter & search
- Authorization
- Public/private visibility
- Kategori validation

### ✅ Validations
- Nilai range & grade calculation
- Presensi status & date format
- User data (email, NIM, phone)
- Role & permissions
- Business logic

## 🔧 Configuration Files

- `jest.config.js` - Jest configuration
- `jest.setup.js` - Mocks & setup
- `package.json` - Test scripts

## 📚 Documentation

- `__tests__/README.md` - Detailed testing guide
- `INSTALL-TESTING.md` - Installation instructions
- `TESTING-IMPLEMENTATION-SUMMARY.md` - Complete summary
- `docs/testing-guru-dosen-wali.md` - Manual test cases

## 🐛 Troubleshooting

### Tests not running?
```bash
# Check if dependencies installed
npm list jest

# Reinstall if needed
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom
```

### Module not found errors?
Check `jest.config.js` has correct `moduleNameMapper`:
```javascript
moduleNameMapper: {
  '^@/(.*)$': '<rootDir>/$1',
}
```

### Tests not detected?
Ensure files match pattern:
- `*.test.ts` or `*.test.tsx`
- `*.spec.ts` or `*.spec.tsx`
- Inside `__tests__/` folder

## ✅ Expected Output

```
PASS  __tests__/api/nilai.test.ts
  ✓ TC-API-001: Should return list of nilai
  ✓ TC-API-002: Should filter nilai by siswaId
  ... (8 more tests)

PASS  __tests__/api/presensi.test.ts
  ✓ TC-API-011: Should return list of presensi
  ✓ TC-API-012: Should filter presensi by date
  ... (19 more tests)

PASS  __tests__/api/perwalian.test.ts
  ✓ TC-API-022: Should return dashboard data
  ... (8 more tests)

PASS  __tests__/api/catatan-wali.test.ts
  ✓ TC-API-031: Should return list of catatan
  ... (17 more tests)

PASS  __tests__/utils/validation.test.ts
  ✓ TC-VAL-001: Should validate nilai range
  ... (17 more tests)

Test Suites: 5 passed, 5 total
Tests:       76 passed, 76 total
Snapshots:   0 total
Time:        X.XXXs
```

## 🎉 Success Indicators

- ✅ All 76 tests pass
- ✅ No errors in console
- ✅ Coverage report generated
- ✅ Fast execution (<10s)

## 📞 Need Help?

1. Check `__tests__/README.md` for detailed guide
2. Review `INSTALL-TESTING.md` for setup issues
3. See `TESTING-IMPLEMENTATION-SUMMARY.md` for overview

---

**Quick Start**: Run `npm run test:unit` after installing dependencies!
