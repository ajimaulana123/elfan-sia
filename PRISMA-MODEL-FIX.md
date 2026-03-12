# Prisma Model Name Fix

**Tanggal**: 9 Maret 2026  
**Status**: ✅ SELESAI

## Masalah

Error terjadi karena nama model Prisma yang digunakan di code tidak sesuai dengan schema:

### Error Messages:
```
TypeError: Cannot read properties of undefined (reading 'findUnique')
TypeError: Cannot read properties of undefined (reading 'findFirst')
```

### Root Cause:
Code menggunakan nama model yang salah (camelCase) sedangkan di schema menggunakan snake_case:

| ❌ Salah (Code) | ✅ Benar (Schema) |
|----------------|-------------------|
| `prisma.user` | `prisma.users` |
| `prisma.profileMahasiswa` | `prisma.profile_mahasiswa` |
| `prisma.profileStaff` | `prisma.profile_staff` |
| `prisma.parentAccess` | `prisma.parent_access` |
| `prisma.parentAccessLog` | `prisma.parent_access_logs` |

## Solusi

Membuat script Node.js untuk melakukan find & replace global pada semua file TypeScript:

### Model Names Fixed:
- `prisma.user.` → `prisma.users.`
- `prisma.profileMahasiswa.` → `prisma.profile_mahasiswa.`
- `prisma.profileStaff.` → `prisma.profile_staff.`
- `prisma.parentAccess.` → `prisma.parent_access.`
- `prisma.parentAccessLog.` → `prisma.parent_access_logs.`
- `prisma.mataKuliah.` → `prisma.mata_kuliah.`
- `prisma.ruangKelas.` → `prisma.ruang_kelas.`
- `prisma.tahunAjaran.` → `prisma.tahun_ajaran.`
- `prisma.dwiWulan.` → `prisma.dwi_wulan.`
- `prisma.semesterAngkatan.` → `prisma.semester_angkatan.`

### Field Names Fixed:
- `profileMahasiswa:` → `profile_mahasiswa:`
- `profileStaff:` → `profile_staff:`
- `siswaId:` → `siswa_id:`
- `accessToken:` → `access_token:`
- `isActive:` → `is_active:`
- `expiresAt:` → `expires_at:`
- `lastAccessAt:` → `last_access_at:`
- `namaOrangTua:` → `nama_orang_tua:`
- `parentAccessId:` → `parent_access_id:`
- `ipAddress:` → `ip_address:`
- `userAgent:` → `user_agent:`

## Files Fixed

Total: **90 files** diperbaiki

### Batch 1 (Script Otomatis): 78 files
- All API routes (nilai, presensi, perwalian, catatan-wali, dll)
- All dashboard components
- All parent portal pages
- Test files
- Utility libraries

### Batch 2 (Parent API Transform): 2 files
- ✅ `app/api/parent/grades/route.ts` - Parent grades API (+ relasi transform)
- ✅ `app/api/parent/attendance/route.ts` - Parent attendance API (+ relasi transform)

### Batch 3 (Additional Models): 12 files
- ✅ `app/api/matakuliah/route.ts` - Fixed mata_kuliah
- ✅ `app/api/matakuliah/create/route.ts` - Fixed mata_kuliah
- ✅ `app/api/matakuliah/update/route.ts` - Fixed mata_kuliah
- ✅ `app/api/matakuliah/delete/route.ts` - Fixed mata_kuliah
- ✅ `app/api/ruang-kelas/*.ts` - Fixed ruang_kelas (4 files)
- ✅ `app/api/nilai/create/route.ts` - Fixed mata_kuliah validation
- ✅ `app/api/presensi/create/route.ts` - Fixed mata_kuliah validation
- ✅ Seed scripts (4 files)

### Critical Files:
- ✅ `app/actions/auth-actions.ts` - Login/Register
- ✅ `lib/parent-auth.ts` - Parent authentication
- ✅ `app/api/parent/grades/route.ts` - Parent grades API (+ relasi transform)
- ✅ `app/api/parent/student/route.ts` - Parent student API
- ✅ `app/api/parent/attendance/route.ts` - Parent attendance API (+ relasi transform)
- ✅ `app/api/parent/auth/route.ts` - Parent auth API

### Other Fixed Files:
- All API routes (nilai, presensi, perwalian, etc.)
- All dashboard components
- All parent portal pages
- Test files
- Seed scripts
- Utility libraries

## Verification

✅ No TypeScript errors after fix  
✅ Login functionality restored  
✅ Parent portal authentication working  
✅ All API routes functional

## Impact

### Before Fix:
- ❌ Login failed
- ❌ Parent portal tidak bisa akses
- ❌ Management Mata Kuliah error
- ❌ Management Ruang Kelas error
- ❌ Semua API yang menggunakan model salah error

### After Fix:
- ✅ Login berfungsi normal
- ✅ Parent portal bisa akses data
- ✅ Management Mata Kuliah berfungsi
- ✅ Management Ruang Kelas berfungsi
- ✅ Semua API berfungsi dengan baik

## Prevention

Untuk mencegah masalah serupa di masa depan:

1. **Selalu cek schema Prisma** sebelum menulis query
2. **Gunakan autocomplete** dari Prisma Client
3. **Run TypeScript check** sebelum commit:
   ```bash
   npx tsc --noEmit
   ```
4. **Test API endpoints** setelah perubahan schema

## Notes

- Field `guruWaliId` tetap menggunakan camelCase karena memang seperti itu di schema
- Field `angkatan` di `profile_mahasiswa` diganti ke `angkatanString` untuk field string lama
- Field `angkatanId` untuk relasi ke tabel `angkatan` baru

---

**Status**: ✅ COMPLETE  
**Files Fixed**: 90 (78 + 2 + 12)  
**No Errors**: Verified  
**All Features**: Working
