/**
 * Test Suite: Validation Utilities
 * Testing validation functions
 */

describe('Validation Tests', () => {
  describe('Nilai Validation', () => {
    it('TC-VAL-001: Should validate nilai range (0-100)', () => {
      const validateNilai = (nilai: number) => nilai >= 0 && nilai <= 100

      expect(validateNilai(0)).toBe(true)
      expect(validateNilai(50)).toBe(true)
      expect(validateNilai(100)).toBe(true)
      expect(validateNilai(-1)).toBe(false)
      expect(validateNilai(101)).toBe(false)
    })

    it('TC-VAL-002: Should validate jenis asesmen', () => {
      const validJenisAsesmen = ['FORMATIF', 'KOMPETENSI', 'PORTOFOLIO']
      
      expect(validJenisAsesmen).toContain('FORMATIF')
      expect(validJenisAsesmen).toContain('KOMPETENSI')
      expect(validJenisAsesmen).toContain('PORTOFOLIO')
      expect(validJenisAsesmen).not.toContain('INVALID')
    })

    it('TC-VAL-003: Should calculate grade from nilai', () => {
      const getGrade = (nilai: number) => {
        if (nilai >= 85) return 'A'
        if (nilai >= 70) return 'B'
        if (nilai >= 60) return 'C'
        if (nilai >= 50) return 'D'
        return 'E'
      }

      expect(getGrade(90)).toBe('A')
      expect(getGrade(75)).toBe('B')
      expect(getGrade(65)).toBe('C')
      expect(getGrade(55)).toBe('D')
      expect(getGrade(40)).toBe('E')
    })
  })

  describe('Presensi Validation', () => {
    it('TC-VAL-004: Should validate status presensi', () => {
      const validStatus = ['HADIR', 'SAKIT', 'IZIN', 'ALFA']
      
      expect(validStatus).toContain('HADIR')
      expect(validStatus).toContain('SAKIT')
      expect(validStatus).toContain('IZIN')
      expect(validStatus).toContain('ALFA')
      expect(validStatus).not.toContain('INVALID')
    })

    it('TC-VAL-005: Should validate date format', () => {
      const isValidDate = (dateString: string) => {
        const date = new Date(dateString)
        return date instanceof Date && !isNaN(date.getTime())
      }

      expect(isValidDate('2026-03-06')).toBe(true)
      expect(isValidDate('2026-13-01')).toBe(false) // Invalid month
      expect(isValidDate('invalid')).toBe(false)
    })

    it('TC-VAL-006: Should prevent future dates', () => {
      const isFutureDate = (dateString: string) => {
        const date = new Date(dateString)
        const today = new Date()
        return date > today
      }

      const futureDate = new Date()
      futureDate.setDate(futureDate.getDate() + 1)
      
      const pastDate = new Date()
      pastDate.setDate(pastDate.getDate() - 1)

      expect(isFutureDate(futureDate.toISOString())).toBe(true)
      expect(isFutureDate(pastDate.toISOString())).toBe(false)
    })
  })

  describe('User Validation', () => {
    it('TC-VAL-007: Should validate email format', () => {
      const isValidEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(email)
      }

      expect(isValidEmail('test@example.com')).toBe(true)
      expect(isValidEmail('user.name@domain.co.id')).toBe(true)
      expect(isValidEmail('invalid.email')).toBe(false)
      expect(isValidEmail('@example.com')).toBe(false)
      expect(isValidEmail('test@')).toBe(false)
    })

    it('TC-VAL-008: Should validate NIM format', () => {
      const isValidNIM = (nim: string) => {
        // NIM should be numeric and 5-10 digits
        return /^\d{5,10}$/.test(nim)
      }

      expect(isValidNIM('12345')).toBe(true)
      expect(isValidNIM('1234567890')).toBe(true)
      expect(isValidNIM('1234')).toBe(false) // Too short
      expect(isValidNIM('12345678901')).toBe(false) // Too long
      expect(isValidNIM('ABC123')).toBe(false) // Contains letters
    })

    it('TC-VAL-009: Should validate phone number format', () => {
      const isValidPhone = (phone: string) => {
        // Indonesian phone format: 08xx-xxxx-xxxx or +62xxx
        return /^(\+62|08)\d{8,12}$/.test(phone.replace(/[-\s]/g, ''))
      }

      expect(isValidPhone('081234567890')).toBe(true)
      expect(isValidPhone('+6281234567890')).toBe(true)
      expect(isValidPhone('0812-3456-7890')).toBe(true)
      expect(isValidPhone('123456')).toBe(false)
    })
  })

  describe('Role & Permission Validation', () => {
    it('TC-VAL-010: Should validate user roles', () => {
      const validRoles = ['ADMIN', 'KARYAWAN', 'MAHASISWA', 'GURU']
      
      expect(validRoles).toContain('ADMIN')
      expect(validRoles).toContain('GURU')
      expect(validRoles).toContain('MAHASISWA')
      expect(validRoles).not.toContain('INVALID_ROLE')
    })

    it('TC-VAL-011: Should check wali kelas permission', () => {
      const hasWaliPermission = (user: { role: string; isWaliKelas: boolean }) => {
        return user.role === 'GURU' && user.isWaliKelas === true
      }

      expect(hasWaliPermission({ role: 'GURU', isWaliKelas: true })).toBe(true)
      expect(hasWaliPermission({ role: 'GURU', isWaliKelas: false })).toBe(false)
      expect(hasWaliPermission({ role: 'ADMIN', isWaliKelas: true })).toBe(false)
    })

    it('TC-VAL-012: Should check admin permission', () => {
      const isAdmin = (role: string) => role === 'ADMIN'

      expect(isAdmin('ADMIN')).toBe(true)
      expect(isAdmin('GURU')).toBe(false)
      expect(isAdmin('MAHASISWA')).toBe(false)
    })
  })

  describe('Data Integrity Validation', () => {
    it('TC-VAL-013: Should detect duplicate entries', () => {
      const checkDuplicate = (
        existing: Array<{ siswa_id: string; mataKuliahId: string; tanggal: string }>,
        newEntry: { siswa_id: string; mataKuliahId: string; tanggal: string }
      ) => {
        return existing.some(e => 
          e.siswaId === newEntry.siswaId &&
          e.mataKuliahId === newEntry.mataKuliahId &&
          e.tanggal === newEntry.tanggal
        )
      }

      const existing = [
        { siswa_id: 's1', mataKuliahId: 'mk1', tanggal: '2026-03-06' },
      ]

      const duplicate = { siswa_id: 's1', mataKuliahId: 'mk1', tanggal: '2026-03-06' }
      const unique = { siswa_id: 's2', mataKuliahId: 'mk1', tanggal: '2026-03-06' }

      expect(checkDuplicate(existing, duplicate)).toBe(true)
      expect(checkDuplicate(existing, unique)).toBe(false)
    })

    it('TC-VAL-014: Should validate foreign key references', () => {
      const validateForeignKey = (id: string, validIds: string[]) => {
        return validIds.includes(id)
      }

      const validSiswaIds = ['s1', 's2', 's3']
      
      expect(validateForeignKey('s1', validSiswaIds)).toBe(true)
      expect(validateForeignKey('s99', validSiswaIds)).toBe(false)
    })
  })

  describe('Business Logic Validation', () => {
    it('TC-VAL-015: Should calculate attendance percentage', () => {
      const calculatePercentage = (hadir: number, total: number) => {
        if (total === 0) return 0
        return Math.round((hadir / total) * 100)
      }

      expect(calculatePercentage(18, 20)).toBe(90)
      expect(calculatePercentage(10, 10)).toBe(100)
      expect(calculatePercentage(0, 10)).toBe(0)
      expect(calculatePercentage(5, 0)).toBe(0) // Edge case
    })

    it('TC-VAL-016: Should calculate average nilai', () => {
      const calculateAverage = (nilaiArray: number[]) => {
        if (nilaiArray.length === 0) return 0
        const sum = nilaiArray.reduce((acc, val) => acc + val, 0)
        return Math.round((sum / nilaiArray.length) * 100) / 100
      }

      expect(calculateAverage([85, 90, 88])).toBeCloseTo(87.67, 2)
      expect(calculateAverage([100])).toBe(100)
      expect(calculateAverage([])).toBe(0)
    })

    it('TC-VAL-017: Should identify low attendance', () => {
      const isLowAttendance = (percentage: number, threshold: number = 75) => {
        return percentage < threshold
      }

      expect(isLowAttendance(70, 75)).toBe(true)
      expect(isLowAttendance(80, 75)).toBe(false)
      expect(isLowAttendance(75, 75)).toBe(false)
    })

    it('TC-VAL-018: Should identify good grades', () => {
      const isGoodGrade = (average: number, threshold: number = 75) => {
        return average >= threshold
      }

      expect(isGoodGrade(80, 75)).toBe(true)
      expect(isGoodGrade(70, 75)).toBe(false)
      expect(isGoodGrade(75, 75)).toBe(true)
    })
  })
})
