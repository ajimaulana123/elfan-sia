T COUNT(*) FROM profile_mahasiswa) as new_total;
```

Expected result: All counts should match (29 total)

## Support

If you encounter issues:
1. Check `lib/profile-helpers.ts` for helper functions
2. Verify data with SQL queries above
3. Old `profiles` table still exists as fallback
4. Rollback plan available above

---

**Migration completed successfully with zero data loss! 🎉**
a)

## Safety Measures Taken

✅ Old table kept intact  
✅ Data copied, not moved  
✅ 100% data verification  
✅ Helper functions for abstraction  
✅ Rollback plan documented  
✅ No breaking changes yet (both tables exist)

## Migration Verification

Run this query to verify data integrity:
```sql
SELECT 
  (SELECT COUNT(*) FROM profiles) as old_total,
  (SELECT COUNT(*) FROM profile_staff) as new_staff,
  (SELECT COUNT(*) FROM profile_mahasiswa) as new_mahasiswa,
  (SELECT COUNT(*) FROM profile_staff) + (SELEC
```

2. **Full rollback:**
```sql
-- Drop new tables
DROP TABLE profile_staff;
DROP TABLE profile_mahasiswa;

-- Revert schema.prisma to backup
-- Run: npx prisma db push
```

## Benefits of New Structure

✅ **Separation of Concerns**: Staff and mahasiswa data clearly separated  
✅ **Type Safety**: No nullable fields that don't apply to role  
✅ **Performance**: Smaller tables, better indexes  
✅ **Maintainability**: Easier to extend role-specific fields  
✅ **Clarity**: Business logic clearer (staff vs mahasiswle editing for all roles
- [ ] Test profile creation for new users
- [ ] Test user registration flow
- [ ] Run E2E tests

### Phase 4: Cleanup (AFTER FULL VERIFICATION)
Only after everything works perfectly:
- [ ] Remove old `profile` relation from User model
- [ ] Drop old `profiles` table
- [ ] Update any remaining references

## Rollback Plan

If issues occur:

1. **Keep using old table temporarily:**
```typescript
// Revert to old code
const profile = await prisma.profile.findUnique({
  where: { userId },
})ndpoints

**Example Update:**
```typescript
// OLD CODE
const profile = await prisma.profile.findUnique({
  where: { userId },
})

// NEW CODE
import { getUserProfile } from '@/lib/profile-helpers'
const profile = await getUserProfile(userId, user.role)
```

### Phase 2: Update Components (REQUIRED)
Update components that display profile data:
- [ ] Dashboard profile display
- [ ] Profile edit forms
- [ ] User lists/tables

### Phase 3: Testing (CRITICAL)
- [ ] Test profile viewing for all roles
- [ ] Test profieTime?
  jenisKelamin    JenisKelamin?
  fotoProfil      String?
  // Mahasiswa specific
  nim             String?          @unique
  prodiId         String?
  angkatan        String?
  semester        Int?
  statusMahasiswa StatusMahasiswa?
  prodi           Prodi?           @relation(...)
}
```

## Next Steps

### Phase 1: Update API Endpoints (REQUIRED)
Update these files to use new helper functions:

**Profile APIs:**
- [ ] `app/api/profile/route.ts` - Get/Update profile
- [ ] Any other profile-related e       String?
  gelarBelakang     String?
  jabatan           String?
  statusKepegawaian StatusKepegawaian?
  tanggalMasuk      DateTime?
  tanggalKeluar     DateTime?
}
```

### ProfileMahasiswa (MAHASISWA)
```prisma
model ProfileMahasiswa {
  id              String           @id @default(uuid())
  userId          String           @unique
  // Common fields
  nik             String?
  namaLengkap     String?
  telepon         String?
  alamat          String?
  tempatLahir     String?
  tanggalLahir    Dat### ProfileStaff (ADMIN, GURU, KARYAWAN)
```prisma
model ProfileStaff {
  id                String              @id @default(uuid())
  userId            String              @unique
  // Common fields
  nik               String?
  namaLengkap       String?
  telepon           String?
  alamat            String?
  tempatLahir       String?
  tanggalLahir      DateTime?
  jenisKelamin      JenisKelamin?
  fotoProfil        String?
  // Staff specific
  nip               String?             @unique
  gelarDepan eated `lib/profile-helpers.ts` with functions:
- `getUserProfile(userId, userRole)` - Get profile by role
- `getUserWithProfile(userId)` - Get user with appropriate profile
- `createProfile(userId, userRole, data)` - Create profile
- `updateProfile(userId, userRole, data)` - Update profile
- `deleteProfile(userId, userRole)` - Delete profile
- `getAllStaffProfiles()` - Get all staff
- `getAllMahasiswaProfiles()` - Get all mahasiswa
- `hasProfile(userId, userRole)` - Check if profile exists

## Database Schema

eserved

## What Was Done

### 1. Schema Changes ✅
- Created `profile_staff` table for ADMIN, GURU, KARYAWAN
- Created `profile_mahasiswa` table for MAHASISWA
- Old `profiles` table kept intact (for safety)
- Updated Prisma schema and generated client

### 2. Data Migration ✅
**Before Migration:**
- Total profiles: 29
- Staff profiles: 13
- Mahasiswa profiles: 16

**After Migration:**
- profile_staff: 13 ✅
- profile_mahasiswa: 16 ✅
- Total migrated: 29 ✅
- **Success Rate: 100%**

### 3. Helper Functions ✅
Cr: February 28, 2026  
**Status**: ✅ SUCCESSFUL  
**Data Loss**: ❌ NONE - All data pron - COMPLETED ✅

## Migration Summary

**Date**rofile Table Migrati# P