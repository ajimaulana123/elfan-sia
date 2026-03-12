# Auto-Checklist Guru Flow

## Problem Statement
Mata kuliah lama sudah punya guru yang di-assign via struktur lama (`pengajaran_mata_kuliah.mataKuliahId`), tapi belum terhubung dengan prodi. Saat assign prodi, guru yang sudah ada harus otomatis ter-checklist.

## Data Structure

### Old Structure (Before Prodi Implementation)
```
mata_kuliah (id: mk-001, nama: "Matematika Dasar")
    ↓
pengajaran_mata_kuliah
    - guruId: guru-001 (Pak Budi)
    - guruId: guru-002 (Bu Ani)
    - mataKuliahId: mk-001 ← Direct link to mata_kuliah
    - mataKuliahProdiId: null
```

### New Structure (After Prodi Assignment)
```
mata_kuliah (id: mk-001, nama: "Matematika Dasar")
    ↓
mata_kuliah_prodi
    - id: mkp-001
    - mataKuliahId: mk-001
    - prodiId: prodi-IF
    - code: IF-MAT101
        ↓
    pengajaran_mata_kuliah
        - guruId: guru-001 (Pak Budi) ← Migrated
        - guruId: guru-002 (Bu Ani) ← Migrated
        - mataKuliahProdiId: mkp-001 ← New link
        - mataKuliahId: null
```

## Implementation Flow

### 1. API Route Enhancement
**GET /api/matakuliah**

```typescript
// Include both old and new structure
include: {
  mata_kuliah_prodi: { ... }, // New structure
  pengajaran_mata_kuliah: {   // Old structure
    where: { 
      mataKuliahId: { not: null } // Only old assignments
    }
  }
}
```

### 2. MataKuliahList Component

```typescript
// Extract existing guru IDs from old structure
const existingGuruIds = mataKuliah.pengajaran_mata_kuliah
  ?.filter(p => p.guruId)
  .map(p => p.guruId) || []

// Pass to form
<AssignProdiForm
  mataKuliah={mataKuliah}
  existingGuruIds={existingGuruIds} // ← Pass existing guru
  onSuccess={...}
/>
```

### 3. AssignProdiForm Component

```typescript
// When prodi is selected, auto-populate with existing guru
const handleProdiToggle = (prodiId: string) => {
  if (!newSelected.has(prodiId)) {
    newSelected.set(prodiId, {
      prodiId,
      blokKe: '',
      guruIds: [...existingGuruIds] // ← Auto-checklist
    })
  }
}
```

### 4. Visual Indicators

```typescript
// Highlight existing guru
const isExisting = existingGuruIds.includes(guru.id)

<label className={isExisting ? 'bg-green-50' : ''}>
  <input checked={prodiData.guruIds.includes(guru.id)} />
  <span className={isExisting ? 'font-medium text-green-700' : ''}>
    {guru.namaLengkap}
    {isExisting && <span>✓</span>}
  </span>
</label>
```

## User Experience Flow

```
1. User opens Daftar Mata Kuliah
   ↓
2. Sees "Matematika Dasar" with yellow warning
   "Belum terhubung dengan program studi"
   ↓
3. Clicks "Assign Prodi" button
   ↓
4. Form opens showing:
   - Mata Kuliah: Matematika Dasar
   - Info: "Guru yang sudah terdaftar: 2 guru"
   - Info: "Guru ini akan otomatis ter-checklist"
   ↓
5. User selects "Informatika" prodi
   ↓
6. Guru list shows:
   ✓ Pak Budi (green background) ← Already checked
   ✓ Bu Ani (green background) ← Already checked
   □ Pak Candra (normal)
   □ Bu Dewi (normal)
   ↓
7. User can:
   - Keep existing guru (do nothing)
   - Add more guru (check Pak Candra)
   - Remove guru (uncheck Bu Ani)
   ↓
8. User selects "Sistem Informasi" prodi
   ↓
9. Same guru auto-checklist for SI prodi
   ↓
10. User clicks "Assign Prodi"
    ↓
11. System creates:
    - mata_kuliah_prodi for IF (code: IF-MAT101)
    - mata_kuliah_prodi for SI (code: SI-MAT101)
    - pengajaran_mata_kuliah records with mataKuliahProdiId
    ↓
12. Success! Mata kuliah now properly linked to prodi
```

## Benefits

1. **Zero Data Loss**: Guru existing tidak hilang saat migrasi
2. **User Convenience**: Tidak perlu re-select guru yang sudah ada
3. **Visual Clarity**: Jelas mana guru existing vs guru baru
4. **Flexibility**: User tetap bisa modify guru per prodi
5. **Consistency**: Semua prodi default punya guru yang sama

## Edge Cases Handled

1. **No Existing Guru**: Form works normally, no auto-checklist
2. **Multiple Prodi**: Each prodi gets same existing guru by default
3. **User Removes Guru**: Can uncheck existing guru if not needed for specific prodi
4. **User Adds Guru**: Can add more guru beyond existing ones
5. **Mixed Selection**: Some prodi with existing guru, some with additional guru

## Code Locations

- **API**: `app/api/matakuliah/route.ts` (line ~20-50)
- **List**: `app/dashboard/matakuliah/MataKuliahList.tsx` (line ~60-70)
- **Form**: `app/dashboard/matakuliah/AssignProdiForm.tsx` (line ~80-90, ~180-200)
- **Endpoint**: `app/api/matakuliah/assign-prodi/route.ts` (entire file)

## Testing Checklist

- [ ] Mata kuliah with existing guru shows correct count
- [ ] Form displays existing guru info in header
- [ ] Guru auto-checklist when prodi selected
- [ ] Green background shows for existing guru
- [ ] Checkmark (✓) appears for existing guru
- [ ] Can uncheck existing guru
- [ ] Can add new guru
- [ ] Multiple prodi all get same existing guru
- [ ] Submit creates correct pengajaran records
- [ ] Old pengajaran records remain unchanged (for backward compatibility)
