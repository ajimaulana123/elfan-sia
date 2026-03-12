# 📋 ANALISIS MENU ADMIN - Yang Perlu Diperbaiki

**Tanggal**: 6 Maret 2026  
**Berdasarkan**: Screenshot & Struktur Database

---

## 🔍 MENU ADMIN SAAT INI

### ✅ Menu yang Sudah Benar:

1. **Beranda** - Dashboard utama ✅
2. **KHS** - Kartu Hasil Studi ✅
3. **Manajemen Perwalian** - Wali kelas management ✅
4. **PERWALIAN** (Section)
   - Perwalian - Dashboard wali kelas ✅
5. **AKADEMIK** (Section)
   - **Tahun Ajaran** ⚠️ PERLU DIGANTI!
   - Program Studi ✅
   - Mata Kuliah ✅
   - Ruang Kelas ✅

---

## ❌ MASALAH UTAMA: "Tahun Ajaran"

### Screenshot Menunjukkan:
```
Menu: "Tahun Ajaran"
Form: 
- Academic Year: 2024/2025
- Semester (Dwi Wulan): Select Semester
- Start Date, End Date
- Status: Inaktiva
```

### Masalah:
1. ❌ **Nama "Tahun Ajaran" tidak sesuai** - Sistem hanya 6 bulan, bukan 1 tahun
2. ❌ **Format "2024/2025" misleading** - Seolah span 2 tahun
3. ❌ **Tidak menggunakan struktur database yang benar** - Seharusnya Angkatan → Semester → Dwi Wulan
4. ❌ **Tabel `tahun_ajaran` tidak terhubung** ke tabel lain (redundant)

---

## ✅ SOLUSI: Ganti dengan Struktur yang Benar

### Struktur Baru:

```
AKADEMIK
├── Manajemen Angkatan       ← BARU (ganti Tahun Ajaran)
│   ├── List Angkatan
│   ├── Create Angkatan
│   └── Manage Semester & Dwi Wulan
├── Program Studi            ← SUDAH ADA
├── Mata Kuliah              ← SUDAH ADA
└── Ruang Kelas              ← SUDAH ADA
```

---

## 📝 PERUBAHAN YANG DIPERLUKAN

### 1. Ganti Menu "Tahun Ajaran" → "Manajemen Angkatan"

**Path**: `/dashboard/tahun-ajaran` → `/dashboard/angkatan`

**Files to Change**:
- `app/dashboard/tahun-ajaran/` → `app/dashboard/angkatan/`
- Update sidebar menu
- Update routing

---

### 2. Buat Struktur Menu Baru

#### A. Manajemen Angkatan (Main Page)
**Path**: `/dashboard/angkatan`

**Features**:
- List semua angkatan
- Create new angkatan
- Edit angkatan
- View detail angkatan
- Manage semester & dwi wulan per angkatan

**Form Fields**:
```
- Tahun: 2024 (integer)
- Angkatan Ke: 1, 2, 3, dst
- Kode: ANG-2024-1 (auto-generated)
- Nama: Angkatan 2024 Batch 1
- Tanggal Mulai: 01/01/2024
- Tanggal Selesai: 30/06/2024 (6 bulan)
- Status: AKTIF, SELESAI, DITUNDA
- Keterangan: (optional)
```

#### B. Manajemen Semester (Sub Page)
**Path**: `/dashboard/angkatan/[id]/semester`

**Features**:
- List semester dalam angkatan
- Create semester (biasanya 1 per angkatan)
- Edit semester
- Manage dwi wulan per semester

**Form Fields**:
```
- Semester Ke: 1 (biasanya selalu 1)
- Nama: Semester 1
- Tanggal Mulai: 01/01/2024
- Tanggal Selesai: 30/06/2024
- Status: BELUM_MULAI, AKTIF, SELESAI
```

#### C. Manajemen Dwi Wulan (Sub Page)
**Path**: `/dashboard/angkatan/[id]/semester/[semesterId]/dwi-wulan`

**Features**:
- List 3 dwi wulan per semester
- Create dwi wulan
- Edit dwi wulan
- Set status (BELUM_MULAI, AKTIF, SELESAI)

**Form Fields**:
```
- Dwi Wulan Ke: 1, 2, 3
- Nama: Dwi Wulan 1, Dwi Wulan 2, Dwi Wulan 3
- Tanggal Mulai: 01/01/2024
- Tanggal Selesai: 28/02/2024 (2 bulan)
- Status: BELUM_MULAI, AKTIF, SELESAI
```

---

## 🎨 UI/UX Design

### Dashboard Angkatan (Main Page)

```
┌─────────────────────────────────────────────────────┐
│ Manajemen Angkatan                                  │
│                                                     │
│ [+ Add New Angkatan]                               │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ Angkatan 2024 Batch 1          [AKTIF]     │   │
│ │ Tahun: 2024 | Periode: 01/01 - 30/06      │   │
│ │                                             │   │
│ │ Semester: 1                                 │   │
│ │ Dwi Wulan: 3 (DW1: Selesai, DW2: Selesai, │   │
│ │            DW3: Aktif)                      │   │
│ │                                             │   │
│ │ [View Details] [Edit] [Manage Semester]    │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ Angkatan 2025 Batch 1    [BELUM_MULAI]     │   │
│ │ Tahun: 2025 | Periode: 01/01 - 30/06      │   │
│ │ ...                                         │   │
│ └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

### Detail Angkatan Page

```
┌─────────────────────────────────────────────────────┐
│ ← Back to Angkatan List                            │
│                                                     │
│ Angkatan 2024 Batch 1                    [AKTIF]  │
│ Periode: 01 Januari 2024 - 30 Juni 2024          │
│                                                     │
│ [Edit Angkatan] [Manage Semester]                 │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ Semester 1                        [AKTIF]   │   │
│ │ 01/01/2024 - 30/06/2024                    │   │
│ │                                             │   │
│ │ Dwi Wulan:                                  │   │
│ │ ┌─────────────────────────────────────┐    │   │
│ │ │ DW 1: 01/01-28/02  [SELESAI]  ✓   │    │   │
│ │ │ DW 2: 01/03-30/04  [SELESAI]  ✓   │    │   │
│ │ │ DW 3: 01/05-30/06  [AKTIF]    ●   │    │   │
│ │ └─────────────────────────────────────┘    │   │
│ │                                             │   │
│ │ [Manage Dwi Wulan]                         │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
│ Mahasiswa Terdaftar: 25 siswa                     │
│ [View Students]                                    │
└─────────────────────────────────────────────────────┘
```

---

## 🔄 MIGRATION PLAN

### Phase 1: Buat Menu Baru (2-3 hari)

1. **Create Folder Structure**
   ```
   app/dashboard/angkatan/
   ├── page.tsx                    # List angkatan
   ├── AngkatanList.tsx
   ├── CreateAngkatanForm.tsx
   ├── AngkatanManagement.tsx
   ├── [id]/
   │   ├── page.tsx               # Detail angkatan
   │   ├── semester/
   │   │   ├── page.tsx           # Manage semester
   │   │   ├── SemesterForm.tsx
   │   │   └── [semesterId]/
   │   │       └── dwi-wulan/
   │   │           ├── page.tsx   # Manage dwi wulan
   │   │           └── DwiWulanForm.tsx
   ```

2. **Create API Routes**
   ```
   app/api/angkatan/
   ├── route.ts                    # GET, POST
   ├── [id]/
   │   ├── route.ts               # GET, PUT, DELETE
   │   └── semester/
   │       ├── route.ts           # GET, POST
   │       └── [semesterId]/
   │           └── dwi-wulan/
   │               └── route.ts   # GET, POST, PUT
   ```

3. **Update Sidebar Menu**
   - Remove "Tahun Ajaran"
   - Add "Manajemen Angkatan"

### Phase 2: Migrate Data (1 hari)

**Jika ada data di `tahun_ajaran`**:
```sql
-- Check existing data
SELECT * FROM tahun_ajaran;

-- Migrate to new structure if needed
-- (Tapi sepertinya tidak perlu karena struktur baru sudah ada)
```

### Phase 3: Update References (1 hari)

1. Update semua referensi ke "Tahun Ajaran"
2. Update dokumentasi
3. Update user manual

### Phase 4: Remove Old Menu (1 hari)

1. Delete `app/dashboard/tahun-ajaran/`
2. Delete `app/api/tahun-ajaran/` (if exists)
3. (Optional) Drop table `tahun_ajaran` atau mark as deprecated

---

## 📊 COMPARISON

### SEBELUM (Tahun Ajaran):
```
❌ Tahun Ajaran
   - Format: 2024/2025 (misleading)
   - Semester: String (not relational)
   - Tidak terhubung ke tabel lain
   - Tidak ada hierarki
```

### SESUDAH (Manajemen Angkatan):
```
✅ Angkatan
   ├── Tahun: 2024 (integer)
   ├── Periode: 6 bulan
   └── Semester (1-to-many)
       └── Dwi Wulan (1-to-many, 3 per semester)
           ├── Nilai (terhubung)
           └── Presensi (terhubung)
```

---

## 🎯 BENEFITS

### 1. Konsistensi dengan Database ✅
- Menggunakan struktur yang sudah ada
- Relasi database digunakan dengan benar
- Data integrity terjaga

### 2. User Experience ✅
- Hierarki yang jelas
- Mudah dipahami (Angkatan → Semester → Dwi Wulan)
- Tidak misleading (6 bulan, bukan 1 tahun)

### 3. Maintainability ✅
- Kode lebih terstruktur
- Mudah di-extend
- Konsisten dengan sistem lain

---

## 📋 CHECKLIST IMPLEMENTASI

### Must Have (Priority 1)
- [ ] Create `/dashboard/angkatan` pages
- [ ] Create API routes for angkatan
- [ ] Create API routes for semester
- [ ] Create API routes for dwi wulan
- [ ] Update sidebar menu
- [ ] Remove old "Tahun Ajaran" menu

### Should Have (Priority 2)
- [ ] Add semester management UI
- [ ] Add dwi wulan management UI
- [ ] Add status management (AKTIF, SELESAI, etc)
- [ ] Add validation & error handling

### Nice to Have (Priority 3)
- [ ] Add bulk operations
- [ ] Add import/export
- [ ] Add timeline visualization
- [ ] Add statistics dashboard

---

## ⚠️ RISKS & MITIGATION

### Risk 1: User Confusion
**Mitigation**: 
- Add clear documentation
- Add in-app help/tooltips
- Training for admin users

### Risk 2: Data Migration Issues
**Mitigation**:
- Backup database before migration
- Test in staging first
- Keep old table for reference

### Risk 3: Breaking Changes
**Mitigation**:
- Maintain backward compatibility where possible
- Gradual rollout
- Feature flags

---

## 📞 RECOMMENDATION

### IMMEDIATE ACTION:

**Ganti menu "Tahun Ajaran" dengan "Manajemen Angkatan"** yang menggunakan struktur database yang benar (Angkatan → Semester → Dwi Wulan).

**Estimasi**: 5-7 hari untuk implementasi lengkap

**Priority**: HIGH - Karena:
1. Struktur database sudah benar, tapi UI belum
2. Nama "Tahun Ajaran" misleading
3. Tabel `tahun_ajaran` tidak digunakan (redundant)

---

**Status**: ⚠️ PERLU PERBAIKAN  
**Impact**: HIGH  
**Effort**: MEDIUM (5-7 hari)

---

**Last Updated**: 6 Maret 2026
