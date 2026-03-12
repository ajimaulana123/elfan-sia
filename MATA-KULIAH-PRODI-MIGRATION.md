# Migration: Mata Kuliah dengan Relasi Prodi

## Overview
Implementasi Opsi A: Many-to-many relationship antara Mata Kuliah dan Prodi menggunakan junction table `mata_kuliah_prodi`.

## Database Changes

### New Table: `mata_kuliah_prodi`
Junction table yang menghubungkan mata kuliah dengan prodi.

**Columns:**
- `id` (UUID, PK)
- `mataKuliahId` (UUID, FK to mata_kuliah)
- `prodiId` (UUID, FK to prodis)
- `code` (VARCHAR, UNIQUE) - Kode mata kuliah spesifik per prodi
- `blokKe` (VARCHAR, nullable)
- `status` (BOOLEAN, default true)
- `createdAt`, `updatedAt`, `deletedAt` (TIMESTAMP)

**Constraints:**
- UNIQUE(`mataKuliahId`, `prodiId`) - Satu mata kuliah hanya bisa di-assign sekali per prodi
- FK to `mata_kuliah` ON DELETE CASCADE
- FK to `prodis` ON DELETE CASCADE

### Modified Table: `mata_kuliah`
- **Removed:** `code` field (moved to junction table)
- **Removed:** `blokKe` field (moved to junction table)
- **Added:** `deskripsi` field (optional description)

### Modified Table: `pengajaran_mata_kuliah`
- **Added:** `mataKuliahProdiId` (UUID, nullable, FK to mata_kuliah_prodi)
- **Modified:** `mataKuliahId` now nullable (for backward compatibility)
- Guru sekarang di-assign ke `mata_kuliah_prodi` (spesifik per prodi) bukan ke `mata_kuliah` (master)

## Data Model

### Before (Old Structure):
```
mata_kuliah
├─ id
├─ code (UNIQUE) ← Masalah: tidak bisa sama untuk prodi berbeda
├─ nama
├─ sks
├─ blokKe
└─ status

pengajaran_mata_kuliah
├─ guruId
└─ mataKuliahId ← Guru mengajar mata kuliah master
```

### After (New Structure):
```
mata_kuliah (Master Data)
├─ id
├─ nama
├─ sks
├─ deskripsi
└─ status

mata_kuliah_prodi (Junction Table)
├─ id
├─ mataKuliahId → mata_kuliah
├─ prodiId → prodis
├─ code (UNIQUE) ← Kode spesifik per prodi
├─ blokKe
└─ status

pengajaran_mata_kuliah
├─ guruId
├─ mataKuliahProdiId → mata_kuliah_prodi ← Guru mengajar mata kuliah spesifik prodi
└─ mataKuliahId (deprecated, for backward compatibility)
```

## Example Data

### Mata Kuliah Master:
```json
{
  "id": "uuid-1",
  "nama": "Matematika Dasar",
  "sks": 3,
  "deskripsi": "Mata kuliah dasar matematika",
  "status": true
}
```

### Mata Kuliah Prodi (Same course, different prodi):
```json
[
  {
    "id": "mkp-uuid-1",
    "mataKuliahId": "uuid-1",
    "prodiId": "prodi-informatika",
    "code": "IF-MAT101",
    "blokKe": "1",
    "status": true
  },
  {
    "id": "mkp-uuid-2",
    "mataKuliahId": "uuid-1",
    "prodiId": "prodi-sistem-informasi",
    "code": "SI-MAT101",
    "blokKe": "1",
    "status": true
  }
]
```

### Pengajaran (Guru assignment):
```json
[
  {
    "guruId": "guru-budi",
    "mataKuliahProdiId": "mkp-uuid-1" // Pak Budi mengajar IF-MAT101
  },
  {
    "guruId": "guru-ani",
    "mataKuliahProdiId": "mkp-uuid-1" // Bu Ani juga mengajar IF-MAT101
  },
  {
    "guruId": "guru-ani",
    "mataKuliahProdiId": "mkp-uuid-2" // Bu Ani juga mengajar SI-MAT101
  }
]
```

## Migration Steps

### Phase 1: Database Migration ✅
- [x] Create `mata_kuliah_prodi` table
- [x] Add `mataKuliahProdiId` to `pengajaran_mata_kuliah`
- [x] Update Prisma schema

### Phase 2: Data Migration (Manual)
- [ ] Migrate existing mata kuliah data to new structure
- [ ] Create mata_kuliah_prodi records from existing mata_kuliah
- [ ] Update pengajaran_mata_kuliah to use mataKuliahProdiId

### Phase 3: API Updates
- [ ] Update `/api/matakuliah/create` - support prodi selection
- [ ] Update `/api/matakuliah/route` - include prodi data
- [ ] Update `/api/matakuliah/update` - handle prodi changes
- [ ] Create `/api/mata-kuliah-prodi/*` endpoints

### Phase 4: UI Updates
- [ ] Update CreateMataKuliahForm - add prodi selection
- [ ] Update MataKuliahList - show prodi and codes
- [ ] Add bulk assignment feature for existing courses

## API Changes

### New Endpoints:
- `POST /api/mata-kuliah-prodi/assign` - Assign existing mata kuliah to prodi
- `GET /api/mata-kuliah-prodi` - Get all mata kuliah prodi
- `DELETE /api/mata-kuliah-prodi/:id` - Remove assignment

### Modified Endpoints:
- `POST /api/matakuliah/create` - Now accepts `prodis` array with codes
- `GET /api/matakuliah` - Returns with `mata_kuliah_prodi` relations
- `PUT /api/matakuliah/update` - Can update prodi assignments

## UI Flow

### Create New Mata Kuliah:
1. Input nama mata kuliah (master)
2. Input SKS dan deskripsi
3. Select multiple prodi (checkbox)
4. For each selected prodi:
   - Input code (or auto-generate)
   - Input blokKe
   - Select guru pengajar (multiple)
5. Submit → Creates:
   - 1 mata_kuliah record
   - N mata_kuliah_prodi records (one per prodi)
   - M pengajaran_mata_kuliah records (guru assignments)

### Assign Existing Mata Kuliah to New Prodi:
1. Select mata kuliah from list
2. Click "Assign to Prodi"
3. Select prodi
4. Input code and blokKe
5. Select guru pengajar
6. Submit → Creates mata_kuliah_prodi and pengajaran records

## Benefits

1. **No Code Duplication**: Kode mata kuliah bisa sama untuk prodi berbeda (IF-MAT101, SI-MAT101)
2. **Flexible Assignment**: Mata kuliah bisa di-share antar prodi
3. **Clear Guru Assignment**: Guru di-assign ke mata kuliah spesifik prodi
4. **Easy Reporting**: Query "mata kuliah apa saja di prodi X" atau "prodi mana saja yang punya mata kuliah Y"
5. **Scalable**: Mudah menambah prodi baru tanpa duplikasi data

## Backward Compatibility

- Field `mataKuliahId` di `pengajaran_mata_kuliah` tetap ada (nullable)
- Existing data masih bisa diakses
- Migration bertahap tanpa breaking changes
