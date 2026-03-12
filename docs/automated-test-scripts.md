# 🤖 AUTOMATED TEST SCRIPTS

**Tanggal:** 6 Maret 2026  
**Framework:** Jest + React Testing Library  
**Coverage Target:** 80%+

---

## 📦 SETUP TESTING ENVIRONMENT

### 1. Install Dependencies

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event jest jest-environment-jsdom
```

### 2. Configure Jest

Create `jest.config.js`:
```javascript
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  collectCoverageFrom: [
    'app/**/*.{js,jsx,ts,tsx}',
    '!app/**/*.d.ts',
    '!app/**/_*.{js,jsx,ts,tsx}',
    '!app/**/layout.{js,jsx,ts,tsx}',
  ],
}

module.exports = createJestConfig(customJestConfig)
```

### 3. Create jest.setup.js

```javascript
import '@testing-library/jest-dom'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/',
    }
  },
  useSearchParams() {
    return new URLSearchParams()
  },
  usePathname() {
    return '/'
  },
}))

// Mock session
jest.mock('@/lib/session', () => ({
  verifySession: jest.fn(() => Promise.resolve({
    userId: 'test-user-id',
    email: 'test@example.com',
    role: 'GURU',
    isWaliKelas: true,
  })),
  createSession: jest.fn(),
  deleteSession: jest.fn(),
}))
```

---

## 🧪 TEST SUITES

### Test Suite 1: Profile Management

**File:** `__tests__/profile/ProfileForm.test.tsx`

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ProfileForm from '@/app/dashboard/profile/ProfileForm'

describe('ProfileForm', () => {
  const mockProfile = {
    namaLengkap: 'John Doe',
    email: 'john@example.com',
    nip: '123456',
    telepon: '08123456789',
    alamat: 'Jakarta',
  }

  beforeEach(() => {
    global.fetch = jest.fn()
  })

  afterEach(() => {
    jest.resetAllMocks()
  })

  test('TC-G-001: Should display profile data', () => {
    render(<ProfileForm profile={mockProfile} userRole="GURU" />)
    
    expect(screen.getByDisplayValue('John Doe')).toBeInTheDocument()
    expect(screen.getByDisplayValue('john@example.com')).toBeInTheDocument()
    expect(screen.getByDisplayValue('123456')).toBeInTheDocument()
  })

  test('TC-G-002: Should update profile successfully', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    })

    render(<ProfileForm profile={mockProfile} userRole="GURU" />)
    
    const nameInput = screen.getByLabelText(/nama lengkap/i)
    fireEvent.change(nameInput, { target: { value: 'Jane Doe' } })
    
    const saveButton = screen.getByRole('button', { name: /save/i })
    fireEvent.click(saveButton)
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/profile/update',
        expect.objectContaining({
          method: 'PUT',
          body: expect.stringContaining('Jane Doe'),
        })
      )
    })
  })

  test('TC-G-003: Should handle upload foto profil', async () => {
    const file = new File(['dummy'], 'profile.png', { type: 'image/png' })
    
    render(<ProfileForm profile={mockProfile} userRole="GURU" />)
    
    const fileInput = screen.getByLabelText(/upload foto/i)
    fireEvent.change(fileInput, { target: { files: [file] } })
    
    await waitFor(() => {
      expect(screen.getByAltText(/preview/i)).toBeInTheDocument()
    })
  })
})
```

---

### Test Suite 2: Nilai Management

**File:** `__tests__/nilai/NilaiManagement.test.tsx`

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import NilaiManagement from '@/app/dashboard/makul-ajar/[id]/NilaiManagement'

describe('NilaiManagement', () => {
  const mockNilai = [
    {
      id: '1',
      siswa: {
        id: 's1',
        profile: { namaLengkap: 'Student 1' },
      },
      jenisAsesmen: 'FORMATIF',
      nilai: 85,
      keterangan: 'Quiz 1',
    },
  ]

  beforeEach(() => {
    global.fetch = jest.fn()
  })

  test('TC-G-006: Should input nilai successfully', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    })

    render(<NilaiManagement mataKuliahId="mk1" />)
    
    const addButton = screen.getByRole('button', { name: /add grade/i })
    fireEvent.click(addButton)
    
    // Fill form
    const nilaiInput = screen.getByLabelText(/nilai/i)
    fireEvent.change(nilaiInput, { target: { value: '85' } })
    
    const saveButton = screen.getByRole('button', { name: /save/i })
    fireEvent.click(saveButton)
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/nilai/create',
        expect.objectContaining({
          method: 'POST',
        })
      )
    })
  })

  test('TC-G-010: Should validate nilai range', async () => {
    render(<NilaiManagement mataKuliahId="mk1" />)
    
    const addButton = screen.getByRole('button', { name: /add grade/i })
    fireEvent.click(addButton)
    
    const nilaiInput = screen.getByLabelText(/nilai/i)
    fireEvent.change(nilaiInput, { target: { value: '150' } })
    
    const saveButton = screen.getByRole('button', { name: /save/i })
    fireEvent.click(saveButton)
    
    await waitFor(() => {
      expect(screen.getByText(/nilai harus antara 0-100/i)).toBeInTheDocument()
    })
  })

  test('TC-G-008: Should edit nilai successfully', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, data: mockNilai }),
    })

    render(<NilaiManagement mataKuliahId="mk1" />)
    
    await waitFor(() => {
      expect(screen.getByText('Student 1')).toBeInTheDocument()
    })
    
    const editButton = screen.getByRole('button', { name: /edit/i })
    fireEvent.click(editButton)
    
    const nilaiInput = screen.getByDisplayValue('85')
    fireEvent.change(nilaiInput, { target: { value: '90' } })
    
    const saveButton = screen.getByRole('button', { name: /save/i })
    fireEvent.click(saveButton)
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/nilai/update',
        expect.objectContaining({
          method: 'PUT',
          body: expect.stringContaining('90'),
        })
      )
    })
  })
})
```

---

### Test Suite 3: Presensi Management

**File:** `__tests__/presensi/PresensiManagement.test.tsx`

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import PresensiManagement from '@/app/dashboard/makul-ajar/[id]/PresensiManagement'

describe('PresensiManagement', () => {
  beforeEach(() => {
    global.fetch = jest.fn()
  })

  test('TC-G-011: Should input presensi successfully', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    })

    render(<PresensiManagement mataKuliahId="mk1" />)
    
    const addButton = screen.getByRole('button', { name: /add attendance/i })
    fireEvent.click(addButton)
    
    // Select status
    const statusSelect = screen.getByLabelText(/status/i)
    fireEvent.change(statusSelect, { target: { value: 'HADIR' } })
    
    const saveButton = screen.getByRole('button', { name: /save/i })
    fireEvent.click(saveButton)
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/presensi/create',
        expect.objectContaining({
          method: 'POST',
        })
      )
    })
  })

  test('TC-G-012: Should bulk input presensi', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    })

    render(<PresensiManagement mataKuliahId="mk1" />)
    
    const bulkButton = screen.getByRole('button', { name: /bulk input/i })
    fireEvent.click(bulkButton)
    
    // Set all to HADIR
    const hadirButton = screen.getByRole('button', { name: /set all hadir/i })
    fireEvent.click(hadirButton)
    
    const saveAllButton = screen.getByRole('button', { name: /save all/i })
    fireEvent.click(saveAllButton)
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled()
    })
  })

  test('TC-G-015: Should prevent duplicate presensi', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: 'Duplicate entry' }),
    })

    render(<PresensiManagement mataKuliahId="mk1" />)
    
    const addButton = screen.getByRole('button', { name: /add attendance/i })
    fireEvent.click(addButton)
    
    const saveButton = screen.getByRole('button', { name: /save/i })
    fireEvent.click(saveButton)
    
    await waitFor(() => {
      expect(screen.getByText(/duplicate entry/i)).toBeInTheDocument()
    })
  })
})
```

---

### Test Suite 4: Perwalian Dashboard

**File:** `__tests__/perwalian/PerwalianDashboard.test.tsx`

```typescript
import { render, screen, waitFor } from '@testing-library/react'
import PerwalianDashboard from '@/app/dashboard/perwalian/PerwalianDashboard'

describe('PerwalianDashboard', () => {
  const mockData = {
    totalSiswa: 15,
    siswaWithGoodGrades: 10,
    siswaWithLowAttendance: 2,
    siswaList: [
      {
        id: 's1',
        profile: { namaLengkap: 'Student 1', nim: '12345' },
      },
    ],
  }

  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: async () => ({ success: true, data: mockData }),
      })
    ) as jest.Mock
  })

  test('TC-DW-001: Should display dashboard statistics', async () => {
    render(<PerwalianDashboard />)
    
    await waitFor(() => {
      expect(screen.getByText('15')).toBeInTheDocument() // Total siswa
      expect(screen.getByText('10')).toBeInTheDocument() // Good grades
      expect(screen.getByText('2')).toBeInTheDocument() // Low attendance
    })
  })

  test('TC-DW-002: Should deny access for non-wali', async () => {
    const mockSession = {
      userId: 'test',
      email: 'test@example.com',
      role: 'GURU',
      isWaliKelas: false,
    }

    // Mock verifySession to return non-wali
    jest.spyOn(require('@/lib/session'), 'verifySession')
      .mockResolvedValueOnce(mockSession)

    const { container } = render(<PerwalianDashboard />)
    
    await waitFor(() => {
      expect(container).toBeEmptyDOMElement()
    })
  })
})
```

---

### Test Suite 5: Catatan Wali

**File:** `__tests__/perwalian/CatatanWali.test.tsx`

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import CatatanPerwalianClient from '@/app/dashboard/perwalian/catatan/CatatanPerwalianClient'

describe('CatatanWali', () => {
  beforeEach(() => {
    global.fetch = jest.fn()
  })

  test('TC-DW-006: Should input catatan wali', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    })

    render(<CatatanPerwalianClient />)
    
    const addButton = screen.getByRole('button', { name: /add note/i })
    fireEvent.click(addButton)
    
    // Fill form
    const judulInput = screen.getByLabelText(/judul/i)
    fireEvent.change(judulInput, { target: { value: 'Konsultasi Nilai' } })
    
    const isiInput = screen.getByLabelText(/isi/i)
    fireEvent.change(isiInput, { target: { value: 'Diskusi tentang nilai...' } })
    
    const saveButton = screen.getByRole('button', { name: /save/i })
    fireEvent.click(saveButton)
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/catatan-wali/create',
        expect.objectContaining({
          method: 'POST',
        })
      )
    })
  })

  test('TC-DW-009: Should filter catatan by siswa', async () => {
    const mockCatatan = [
      { id: '1', siswaId: 's1', judul: 'Note 1' },
      { id: '2', siswaId: 's2', judul: 'Note 2' },
    ]

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, data: mockCatatan }),
    })

    render(<CatatanPerwalianClient />)
    
    await waitFor(() => {
      expect(screen.getByText('Note 1')).toBeInTheDocument()
      expect(screen.getByText('Note 2')).toBeInTheDocument()
    })
    
    const filterSelect = screen.getByLabelText(/filter by siswa/i)
    fireEvent.change(filterSelect, { target: { value: 's1' } })
    
    await waitFor(() => {
      expect(screen.getByText('Note 1')).toBeInTheDocument()
      expect(screen.queryByText('Note 2')).not.toBeInTheDocument()
    })
  })
})
```

---

## 🚀 RUNNING TESTS

### Run All Tests
```bash
npm test
```

### Run Specific Test Suite
```bash
npm test ProfileForm.test.tsx
```

### Run with Coverage
```bash
npm test -- --coverage
```

### Watch Mode
```bash
npm test -- --watch
```

---

## 📊 COVERAGE REPORT

### Target Coverage:
- Statements: 80%+
- Branches: 75%+
- Functions: 80%+
- Lines: 80%+

### Generate HTML Report:
```bash
npm test -- --coverage --coverageReporters=html
```

Then open `coverage/index.html` in browser.

---

## 🔄 CI/CD INTEGRATION

### GitHub Actions Workflow

Create `.github/workflows/test.yml`:

```yaml
name: Run Tests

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
    
    - name: Run tests
      run: npm test -- --coverage
    
    - name: Upload coverage
      uses: codecov/codecov-action@v3
      with:
        files: ./coverage/coverage-final.json
        flags: unittests
        name: codecov-umbrella
```

---

## 📝 TEST MAINTENANCE

### Best Practices:
1. ✅ Keep tests simple and focused
2. ✅ Use descriptive test names
3. ✅ Mock external dependencies
4. ✅ Test user behavior, not implementation
5. ✅ Maintain test data fixtures
6. ✅ Update tests when features change

### Regular Tasks:
- Weekly: Review failing tests
- Monthly: Update test coverage
- Quarterly: Refactor test code

---

**END OF DOCUMENT**

**Status:** Ready for Implementation  
**Next Steps:** Run `npm install` and execute tests
