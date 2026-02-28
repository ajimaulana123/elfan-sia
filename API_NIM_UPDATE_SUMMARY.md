# API Updates Summary - NIM/NIP Support

## Changes Made

All APIs that return student (MAHASISWA) data have been updated to include:
- `role` field (to identify user type)
- `nim` field (student ID number)
- `nip` field (staff ID number - kept for backward compatibility)

## Updated API Endpoints

### 1. ✅ `/api/users/mahasiswa` (GET)
**Used by:** Makul Ajar pages, general student lists
**Changes:**
- Added `role` to select
- Added `nim` to profile select
**Impact:** All makul-ajar pages now receive nim data

### 2. ✅ `/api/manajemen-perwalian/siswa` (GET)
**Used by:** Manajemen Perwalian page (Admin)
**Changes:**
- Added `role` to select
- Added `nim` to profile select
- Changed response to use `nim` for students: `nip: siswa.profile?.nim || siswa.profile?.nip || '-'`
**Impact:** Assign Siswa modal now shows NIM

### 3. ✅ `/api/perwalian/siswa` (GET)
**Used by:** Perwalian Dashboard (Guru Wali)
**Changes:**
- Added `role` to select
- Added `nim` to profile select
- Changed response to use `nim` for students
**Impact:** Perwalian dashboard shows correct NIM

### 4. ✅ `/api/presensi` (GET)
**Used by:** Presensi management pages
**Changes:**
- Added `role` to siswa select
- Added `nim` to siswa profile select
**Impact:** Presensi lists show NIM correctly

### 5. ✅ `/api/nilai` (GET)
**Used by:** Nilai management pages
**Changes:**
- Added `role` to siswa select
- Added `nim` to siswa profile select
**Impact:** Nilai lists show NIM correctly

### 6. ✅ `/api/deskripsi-capaian` (GET)
**Used by:** Deskripsi Capaian pages
**Changes:**
- Added `role` to siswa select
- Added `nim` to siswa profile select
**Impact:** Deskripsi lists show NIM correctly

## Response Format

### Before:
```json
{
  "siswa": {
    "id": "uuid",
    "email": "student@example.com",
    "profile": {
      "namaLengkap": "Student Name",
      "nip": "25.15.00214"  // Wrong! This is NIM, not NIP
    }
  }
}
```

### After:
```json
{
  "siswa": {
    "id": "uuid",
    "email": "student@example.com",
    "role": "MAHASISWA",
    "profile": {
      "namaLengkap": "Student Name",
      "nip": null,
      "nim": "25.15.00214"  // Correct!
    }
  }
}
```

## Frontend Integration

Frontend components use `getIdNumber(user)` utility function which:
- Checks user role
- Returns `nim` for MAHASISWA
- Returns `nip` for GURU/KARYAWAN/ADMIN

## Testing Checklist

- [x] API returns `role` field
- [x] API returns `nim` field for students
- [ ] Test Makul Ajar pages show NIM
- [ ] Test Manajemen Perwalian shows NIM
- [ ] Test Perwalian Dashboard shows NIM
- [ ] Test Presensi pages show NIM
- [ ] Test Nilai pages show NIM
- [ ] Test Deskripsi Capaian shows NIM

## Migration Notes

1. Database migration already completed (moved NIM from nip to nim column)
2. All APIs updated to include new fields
3. Frontend components updated to use utility function
4. No breaking changes - backward compatible

## Next Steps

1. Clear browser cache and test all pages
2. Verify NIM displays correctly in all student lists
3. Update any remaining pages that still show empty NIM
4. Consider deprecating direct `nip` access in favor of utility function
