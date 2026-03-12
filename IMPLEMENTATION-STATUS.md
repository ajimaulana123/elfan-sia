# Implementation Status: Mata Kuliah dengan Relasi Prodi

## ✅ Completed

### 1. Database Migration
- [x] Created `mata_kuliah_prodi` junction table
- [x] Added `mataKuliahProdiId` to `pengajaran_mata_kuliah`
- [x] Updated Prisma schema with new models and relations
- [x] Added indexes for performance

### 2. API Endpoints
- [x] Updated `POST /api/matakuliah/create` - Now supports multiple prodi with codes
- [x] Updated `GET /api/matakuliah` - Returns with prodi relations
- [x] Created `GET /api/mata-kuliah-prodi` - Get all mata kuliah prodi assignments
- [x] Fixed `GET /api/prodi` - Changed from `prisma.prodi` to `prisma.prodis`

### 3. Documentation
- [x] Created MATA-KULIAH-PRODI-MIGRATION.md with full migration guide
- [x] Created IMPLEMENTATION-STATUS.md (this file)

## 🚧 In Progress / Next Steps

### 4. UI Updates (NEXT)
- [ ] Update `CreateMataKuliahForm.tsx`:
  - Add prodi selection (multiple checkboxes)
  - For each selected prodi: input code, blokKe, select guru
  - Update form submission to send new data structure
  
- [ ] Update `MataKuliahList.tsx`:
  - Show prodi assignments in table
  - Display codes per prodi
  - Show guru per prodi assignment
  
- [ ] Create new component `AssignMataKuliahToProdi.tsx`:
  - For assigning existing mata kuliah to new prodi
  - Bulk assignment feature

### 5. Data Migration (MANUAL)
- [ ] Migrate existing mata kuliah data:
  ```sql
  -- For each existing mata_kuliah:
  -- 1. Keep the master record (remove code, blokKe)
  -- 2. Create mata_kuliah_prodi record with the old code
  -- 3. Update pengajaran_mata_kuliah to use mataKuliahProdiId
  ```

### 6. Additional API Endpoints
- [ ] `POST /api/mata-kuliah-prodi/assign` - Assign existing mata kuliah to prodi
- [ ] `DELETE /api/mata-kuliah-prodi/:id` - Remove prodi assignment
- [ ] `PUT /api/mata-kuliah-prodi/:id` - Update code/blokKe for assignment

## 📋 Current Data Structure

### Request Format for Create Mata Kuliah:
```json
{
  "nama": "Matematika Dasar",
  "sks": 3,
  "deskripsi": "Mata kuliah dasar matematika",
  "status": true,
  "prodis": [
    {
      "prodiId": "uuid-prodi-informatika",
      "code": "IF-MAT101",
      "blokKe": "1",
      "guruIds": ["uuid-guru-1", "uuid-guru-2"]
    },
    {
      "prodiId": "uuid-prodi-si",
      "code": "SI-MAT101",
      "blokKe": "1",
      "guruIds": ["uuid-guru-2"]
    }
  ]
}
```

### Response Format from GET Mata Kuliah:
```json
{
  "success": true,
  "mataKuliah": [
    {
      "id": "uuid-mk",
      "nama": "Matematika Dasar",
      "sks": 3,
      "deskripsi": "...",
      "status": true,
      "mata_kuliah_prodi": [
        {
          "id": "uuid-mkp-1",
          "code": "IF-MAT101",
          "blokKe": "1",
          "prodis": {
            "id": "uuid-prodi-if",
            "code": "IF",
            "nama": "Informatika",
            "jenjang": "S1"
          },
          "pengajaran_mata_kuliah": [
            {
              "guruId": "uuid-guru-1",
              "users": {
                "profile_staff": {
                  "namaLengkap": "Pak Budi"
                }
              }
            }
          ]
        }
      ]
    }
  ]
}
```

## 🔧 Technical Notes

### Prisma Client Generation
If you encounter "EPERM" error on Windows when running `npx prisma generate`, this is normal. The schema is already updated and will work after restart or manual generation.

### Backward Compatibility
- Old `pengajaran_mata_kuliah` records with `mataKuliahId` still work
- New records use `mataKuliahProdiId`
- Migration can be done gradually

### Performance Considerations
- Added indexes on junction table for fast queries
- Use `include` carefully to avoid N+1 queries
- Consider pagination for large datasets

## 🎯 Priority Tasks

1. **HIGH**: Update UI forms to support new structure
2. **HIGH**: Test create mata kuliah with multiple prodi
3. **MEDIUM**: Create data migration script for existing data
4. **MEDIUM**: Add bulk assignment feature
5. **LOW**: Add validation for duplicate assignments

## 📞 Questions to Resolve

1. Should we auto-generate codes based on prodi code + sequence?
   - Example: IF-001, IF-002, SI-001, etc.
   
2. What happens when a prodi is deleted?
   - CASCADE delete mata_kuliah_prodi (current implementation)
   - Or soft delete and keep historical data?

3. Should we allow editing prodi assignments after creation?
   - Or only allow adding new assignments?

## 🐛 Known Issues

- Prisma generate error on Windows (EPERM) - not critical, schema is updated
- Need to restart dev server after schema changes
- Old mata kuliah data needs manual migration

## ✨ Next Immediate Action

**Update the UI forms** to support the new data structure. Start with `CreateMataKuliahForm.tsx`.
