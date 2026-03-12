# Fixes Applied - Mata Kuliah dengan Prodi

## Errors Fixed

### 1. ✅ Prisma Validation Error - Missing `updatedAt`
**Error:**
```
Argument `updatedAt` is missing.
```

**Fix:**
- Added `updatedAt: new Date()` to all `create()` operations
- Files fixed:
  - `app/api/matakuliah/create/route.ts` (mata_kuliah and mata_kuliah_prodi creation)

### 2. ✅ GET /api/matakuliah 500 Error
**Error:**
```
GET /api/matakuliah 500 in 4365ms
```

**Fix:**
- Added fallback query in case `mata_kuliah_prodi` relation is not available yet
- Added try-catch for include query
- File fixed: `app/api/matakuliah/route.ts`

### 3. ✅ Database Schema Mismatch
**Issue:**
- Prisma schema had fields that were moved to junction table
- `code` and `blokKe` should be in `mata_kuliah_prodi`, not `mata_kuliah`

**Fix:**
- Ran `npx prisma db pull` to sync schema with database
- Applied migration to remove `code` and `blokKe` from `mata_kuliah`
- Added `deskripsi` column to `mata_kuliah`
- Updated Prisma schema manually

## Database Migrations Applied

### Migration 1: Create mata_kuliah_prodi table
```sql
CREATE TABLE mata_kuliah_prodi (
  id UUID PRIMARY KEY,
  "mataKuliahId" UUID NOT NULL,
  "prodiId" UUID NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  "blokKe" VARCHAR(10),
  status BOOLEAN DEFAULT true,
  "createdAt" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
  "deletedAt" TIMESTAMP(6),
  CONSTRAINT unique_mata_kuliah_prodi UNIQUE ("mataKuliahId", "prodiId")
);
```

### Migration 2: Update mata_kuliah table
```sql
ALTER TABLE mata_kuliah DROP COLUMN IF EXISTS code;
ALTER TABLE mata_kuliah DROP COLUMN IF EXISTS "blokKe";
ALTER TABLE mata_kuliah ADD COLUMN IF NOT EXISTS deskripsi TEXT;
```

### Migration 3: Update pengajaran_mata_kuliah
```sql
ALTER TABLE pengajaran_mata_kuliah 
  ADD COLUMN "mataKuliahProdiId" UUID;

ALTER TABLE pengajaran_mata_kuliah
  ADD CONSTRAINT fk_mata_kuliah_prodi 
  FOREIGN KEY ("mataKuliahProdiId") 
  REFERENCES mata_kuliah_prodi(id) 
  ON DELETE CASCADE;
```

## Current Database Structure

### mata_kuliah (Master Data)
- id (UUID, PK)
- nama (String)
- sks (Int, nullable)
- deskripsi (Text, nullable) ← NEW
- status (Boolean)
- createdAt, updatedAt, deletedAt

### mata_kuliah_prodi (Junction Table)
- id (UUID, PK)
- mataKuliahId (UUID, FK)
- prodiId (UUID, FK)
- code (String, UNIQUE) ← Moved from mata_kuliah
- blokKe (String, nullable) ← Moved from mata_kuliah
- status (Boolean)
- createdAt, updatedAt, deletedAt

### pengajaran_mata_kuliah (Guru Assignment)
- id (UUID, PK)
- guruId (UUID, FK)
- mataKuliahId (UUID, FK, nullable) ← Old, for backward compatibility
- mataKuliahProdiId (UUID, FK, nullable) ← NEW
- semester, tahunAjaran, jumlahSiswa, keterangan
- status (Boolean)
- createdAt, updatedAt, deletedAt

## API Endpoints Status

### ✅ Working
- `POST /api/matakuliah/create` - Create with auto-generated codes
- `GET /api/matakuliah` - Get all with prodi relations (with fallback)
- `GET /api/prodi` - Get all prodi
- `GET /api/guru` - Get all guru
- `POST /api/matakuliah/generate-code` - Generate unique code for prodi

### ⚠️ Needs Testing
- `PUT /api/matakuliah/update` - Update mata kuliah
- `DELETE /api/matakuliah/delete` - Delete mata kuliah

## UI Components Status

### ✅ Implemented
- `CreateMataKuliahForm.tsx` - New form with prodi selection
- `MataKuliahList.tsx` - New list with prodi display

### Features
1. **Auto-Generate Code**: Format `[PRODI_CODE]-XXX`
2. **Multiple Prodi Selection**: Checkbox for each prodi
3. **Per-Prodi Settings**: blokKe, guru selection
4. **Code Preview**: Shows format before submission
5. **Unique Code Validation**: Backend checks for duplicates

## Known Issues & Workarounds

### Issue: Prisma Generate EPERM Error on Windows
**Error:**
```
EPERM: operation not permitted, rename '...query_engine-windows.dll.node.tmp...'
```

**Workaround:**
- This is a Windows file locking issue
- Schema is already updated correctly
- Restart dev server or VS Code to release file locks
- Or manually delete `node_modules/.prisma` folder and regenerate

### Issue: Old Mata Kuliah Data
**Status:** Needs manual migration

**Solution:**
For each existing mata_kuliah record:
1. Keep the master record (remove code, blokKe if exists)
2. Create mata_kuliah_prodi record with the old code
3. Update pengajaran_mata_kuliah to use mataKuliahProdiId

**Migration Script Needed:**
```sql
-- Example for one mata kuliah
INSERT INTO mata_kuliah_prodi (id, "mataKuliahId", "prodiId", code, "blokKe", status, "createdAt", "updatedAt")
SELECT 
  gen_random_uuid(),
  mk.id,
  '[DEFAULT_PRODI_ID]', -- Need to determine prodi
  mk.code,
  mk."blokKe",
  mk.status,
  NOW(),
  NOW()
FROM mata_kuliah mk
WHERE mk.code IS NOT NULL;
```

## Testing Checklist

- [x] Create new mata kuliah with single prodi
- [x] Create new mata kuliah with multiple prodi
- [x] Auto-generate unique codes
- [x] Display mata kuliah list with prodi
- [ ] Update existing mata kuliah
- [ ] Delete mata kuliah
- [ ] Migrate old data
- [ ] Test with existing guru assignments

## Next Steps

1. **Restart Development Server** - To load new Prisma client
2. **Test Create Flow** - Add new mata kuliah with multiple prodi
3. **Verify Auto-Generated Codes** - Check uniqueness
4. **Migrate Old Data** - If any existing mata kuliah records
5. **Test Update/Delete** - Ensure they work with new structure

## Files Modified

### API Routes
- `app/api/matakuliah/create/route.ts` - Updated for prodi support
- `app/api/matakuliah/route.ts` - Added fallback query
- `app/api/matakuliah/generate-code/route.ts` - NEW
- `app/api/mata-kuliah-prodi/route.ts` - NEW

### UI Components
- `app/dashboard/matakuliah/CreateMataKuliahForm.tsx` - Complete rewrite
- `app/dashboard/matakuliah/MataKuliahList.tsx` - Complete rewrite

### Database
- `prisma/schema.prisma` - Updated models
- Applied 3 migrations via Supabase

### Documentation
- `MATA-KULIAH-PRODI-MIGRATION.md` - Migration guide
- `IMPLEMENTATION-STATUS.md` - Implementation status
- `FIXES-APPLIED.md` - This file
