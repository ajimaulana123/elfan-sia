# Bulk Assign Mata Kuliah ke AI Engineer

## Overview
Fitur untuk assign semua mata kuliah yang belum terhubung dengan prodi secara otomatis ke program studi AI Engineer dalam satu klik.

## Problem
- Ada 10 mata kuliah yang sudah terdaftar tapi belum terhubung dengan prodi
- Semua mata kuliah ini seharusnya untuk prodi AI Engineer
- Setiap mata kuliah sudah punya 1 guru yang terdaftar
- Manual assign satu-satu akan memakan waktu

## Solution

### 1. API Endpoint
**POST /api/matakuliah/bulk-assign-prodi**

Endpoint untuk bulk assign mata kuliah ke prodi tertentu.

**Request Body:**
```json
{
  "prodiId": "039b9174-5a95-49eb-9ed5-5591c946f858", // AI Engineer
  "mataKuliahIds": [] // Optional, jika kosong = assign semua tanpa prodi
}
```

**Response:**
```json
{
  "success": true,
  "message": "Berhasil assign 10 mata kuliah ke AI Enginer",
  "summary": {
    "total": 10,
    "success": 10,
    "failed": 0,
    "prodiNama": "AI Enginer",
    "prodiCode": "AE"
  },
  "results": [
    {
      "mataKuliahId": "...",
      "nama": "Adab Filosofis",
      "code": "AE-001",
      "guruCount": 1,
      "success": true
    },
    // ... more results
  ]
}
```

**Fitur:**
- Auto-generate kode mata kuliah (AE-001, AE-002, dst)
- Migrate guru dari struktur lama ke struktur baru
- Batch processing dengan error handling per item
- Detailed results untuk setiap mata kuliah

### 2. UI Component
**BulkAssignButton.tsx**

Tombol dengan modal dialog untuk bulk assign.

**Features:**
- Warning message sebelum proses
- Loading state dengan spinner
- Success/error feedback dengan detail
- Auto-refresh list setelah success
- Scrollable results untuk banyak mata kuliah

**Location:** Di header halaman Manajemen Mata Kuliah

### 3. TypeScript Script (Optional)
**scripts/bulk-assign-ai-engineer.ts**

Script untuk run bulk assign via command line (untuk development/testing).

**Usage:**
```bash
npx tsx scripts/bulk-assign-ai-engineer.ts
```

## Data Flow

```
1. User clicks "Bulk Assign to AI Engineer"
   ↓
2. Modal shows warning and confirmation
   ↓
3. User clicks "Start Bulk Assign"
   ↓
4. API fetches all mata kuliah without prodi
   ↓
5. For each mata kuliah:
   - Generate code (AE-001, AE-002, etc)
   - Create mata_kuliah_prodi record
   - Migrate guru to new structure
   ↓
6. Return detailed results
   ↓
7. Show success message with summary
   ↓
8. Auto-refresh list after 3 seconds
```

## Database Changes

### Before Bulk Assign:
```
mata_kuliah (10 records)
├─ Adab Filosofis
├─ Adab Praktis
├─ Desain Kreatif Digital 1
├─ ... (7 more)
└─ UI/UX Design 1

pengajaran_mata_kuliah (10 records)
├─ mataKuliahId: adab-filosofis-id
├─ mataKuliahId: adab-praktis-id
└─ ... (8 more)
└─ mataKuliahProdiId: null (all)
```

### After Bulk Assign:
```
mata_kuliah (10 records - unchanged)

mata_kuliah_prodi (10 NEW records)
├─ AE-001 → Adab Filosofis → AI Engineer
├─ AE-002 → Adab Praktis → AI Engineer
├─ AE-003 → Desain Kreatif Digital 1 → AI Engineer
└─ ... (7 more)

pengajaran_mata_kuliah (10 NEW records)
├─ mataKuliahProdiId: ae-001-id
├─ mataKuliahProdiId: ae-002-id
└─ ... (8 more)
└─ mataKuliahId: null (all new)

pengajaran_mata_kuliah (10 OLD records - kept for backward compatibility)
├─ mataKuliahId: adab-filosofis-id
└─ ... (9 more)
```

## Mata Kuliah yang Di-Assign

Berdasarkan data saat ini, 10 mata kuliah ini akan di-assign:

1. **Adab Filosofis** (2 SKS, 1 guru) → AE-001
2. **Adab Praktis** (2 SKS, 1 guru) → AE-002
3. **Desain Kreatif Digital 1** (2 SKS, 1 guru) → AE-003
4. **Desain Visual Kreatif AI** (2 SKS, 1 guru) → AE-004
5. **Fadhilah Amal** (2 SKS, 1 guru) → AE-005
6. **Literasi & Komunikasi** (2 SKS, 1 guru) → AE-006
7. **Microsoft Office (Word, Excel & Power Point)** (2 SKS, 1 guru) → AE-007
8. **Parenting** (2 SKS, 1 guru) → AE-008
9. **Tsaqofah Islamiyah** (2 SKS, 1 guru) → AE-009
10. **UI/UX Design 1** (2 SKS, 1 guru) → AE-010

## Usage Instructions

### Via UI (Recommended):
1. Login sebagai ADMIN
2. Buka halaman "Manajemen Mata Kuliah"
3. Klik tombol "Bulk Assign to AI Engineer" di header
4. Baca warning message
5. Klik "Start Bulk Assign"
6. Wait for processing (should be quick)
7. Review results
8. Click "Close"
9. List akan auto-refresh dan menampilkan mata kuliah dengan prodi

### Via Script (Development):
```bash
# From project root
npx tsx scripts/bulk-assign-ai-engineer.ts
```

## Validation & Error Handling

### API Validation:
- User must be ADMIN
- Prodi must exist
- At least 1 mata kuliah to process
- Code uniqueness check
- Transaction rollback on error

### Error Handling:
- Per-item error handling (one failure doesn't stop others)
- Detailed error messages in results
- Summary shows success/failed counts
- UI shows which items failed and why

## Testing Checklist

- [ ] Button appears in header
- [ ] Modal opens on click
- [ ] Warning message displays correctly
- [ ] Cancel button works
- [ ] Start button triggers API call
- [ ] Loading spinner shows during processing
- [ ] Success message shows with correct counts
- [ ] Results list shows all mata kuliah
- [ ] Each result shows code and guru count
- [ ] Failed items show error message
- [ ] Close button works
- [ ] List auto-refreshes after success
- [ ] Mata kuliah now show prodi in list
- [ ] Guru assignments are correct
- [ ] Codes are sequential (AE-001, AE-002, etc)

## Button Colors (Following Standards)

- **Bulk Assign Button**: Blue (bg-blue-600 hover:bg-blue-700) - Primary action
- **Cancel Button**: Gray border (variant="outline") - Cancel action
- **Start Button**: Blue (bg-blue-600 hover:bg-blue-700) - Primary action
- **Close Button**: Blue (bg-blue-600 hover:bg-blue-700) - Primary action

## Security

- Only ADMIN role can access
- Session verification required
- Input validation with Zod
- SQL injection prevention via Prisma
- Transaction safety

## Performance

- Batch processing (not individual API calls)
- Single database transaction per mata kuliah
- Efficient queries with proper indexes
- Should complete in < 5 seconds for 10 items

## Future Improvements

- [ ] Select specific mata kuliah to assign (not all)
- [ ] Choose different prodi (not hardcoded AI Engineer)
- [ ] Undo bulk assign feature
- [ ] Export results to CSV
- [ ] Email notification after completion
- [ ] Progress bar during processing
- [ ] Dry-run mode (preview without saving)

## Rollback (If Needed)

If you need to undo the bulk assign:

```sql
-- Delete new mata_kuliah_prodi records
DELETE FROM mata_kuliah_prodi 
WHERE code LIKE 'AE-%' 
AND "createdAt" > '2024-XX-XX'; -- Use actual date

-- Delete new pengajaran records
DELETE FROM pengajaran_mata_kuliah 
WHERE "mataKuliahProdiId" IS NOT NULL 
AND "createdAt" > '2024-XX-XX'; -- Use actual date
```

Note: Old pengajaran records (with mataKuliahId) are preserved for safety.
