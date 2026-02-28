# Summary: NIP/NIM Display Update

## Changes Made

### 1. Created Utility Function
**File:** `lib/profile-utils.ts`
- `getIdNumber(user)` - Returns NIM for MAHASISWA, NIP for others
- `getIdNumberLabel(role)` - Returns "NIM" or "NIP" based on role
- `getIdNumberWithLabel(user)` - Returns formatted string with label
- `hasIdNumber(user)` - Checks if user has ID number

### 2. Updated Type Definitions
Added `role`, `nim` fields to Siswa/User types in:
- ✅ PresensiManagement.tsx
- ✅ NilaiManagement.tsx
- ✅ SiswaWithNilai.tsx
- ✅ BulkPresensiInput.tsx
- ✅ BulkNilaiInput.tsx
- ✅ DeskripsiCapaianManagement.tsx
- ✅ BulkDeskripsiInput.tsx

### 3. Replaced Direct nip Access
Changed from `profile?.nip` to `getIdNumber(user)` in:
- ✅ PresensiManagement.tsx (line 225)
- ✅ NilaiManagement.tsx (line 164)
- ✅ SiswaWithNilai.tsx (line 223)
- ✅ BulkPresensiInput.tsx (line 241)
- ✅ BulkNilaiInput.tsx (line 173)
- ✅ DeskripsiCapaianManagement.tsx (line 268)
- ✅ BulkDeskripsiInput.tsx (line 208)

### 4. Files Still Need Update
- ⏳ PerwalianDashboard.tsx
- ⏳ ProfileForm.tsx
- ⏳ CatatanPerwalianClient.tsx
- ⏳ EditUserProfileModal.tsx
- ⏳ DetailSiswaPerwalianClient.tsx
- ⏳ ManajemenPerwalianClient.tsx

## How It Works

### Before:
```tsx
<td>{siswa.profile?.nip || '-'}</td>
```
This always showed NIP, even for students (wrong!)

### After:
```tsx
<td>{getIdNumber(siswa)}</td>
```
This shows:
- NIM for MAHASISWA
- NIP for GURU/KARYAWAN/ADMIN

## Testing

To verify the changes work:
1. Login as GURU
2. Go to Makul Ajar → Select a course
3. Check Presensi, Nilai, Deskripsi tabs
4. Verify students show NIM (format: 25.15.00XXX)
5. Verify teachers show NIP (if they have one)

## Next Steps

1. Update remaining perwalian files
2. Update profile display files
3. Update API responses to include `role` field
4. Test all pages thoroughly
5. Update database queries to include `nim` field
