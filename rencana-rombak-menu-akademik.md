# 🔄 RENCANA ROMBAK MENU AKADEMIK

**Tanggal:** 6 Maret 2026  
**Tujuan:** Membuat sistem menu akademik yang terintegrasi dan saling terhubung  
**Status:** Planning

---

## 🎯 TUJUAN PEROMBAKAN

### Masalah Saat Ini:
1. ❌ Menu terpisah-pisah tanpa alur yang jelas
2. ❌ Data tidak terhubung antar modul
3. ❌ Tidak ada hierarki akademik yang jelas
4. ❌ User harus input data berulang-ulang
5. ❌ Tidak ada validasi antar modul

### Target Setelah Perombakan:
1. ✅ Alur akademik yang jelas dan terstruktur
2. ✅ Data terhubung otomatis antar modul
3. ✅ Hierarki akademik yang logis
4. ✅ Input data sekali, digunakan di semua modul
5. ✅ Validasi otomatis antar modul

---

## 📊 HIERARKI AKADEMIK YANG BENAR

```
INSTITUSI
└── PRODI (Program Studi)
    └── ANGKATAN (Cohort)
        └── SEMESTER ANGKATAN
            ├── DWI WULAN 1
            │   ├── MATA KULIAH SEMESTER
            │   │   ├── Mata Kuliah
            │   │   ├── Dosen Pengampu
            │   │   ├── Ruang Kelas
            │   │   └── Jadwal
            │   ├── MAHASISWA (enrolled)
            │   ├── NILAI (per mata kuliah, per mahasiswa)
            │   └── PRESENSI (per mata kuliah, per mahasiswa)
            ├── DWI WULAN 2
            └── DWI WULAN 3
```

---

## 🗂️ STRUKTUR MENU BARU

### 1. MENU UTAMA: AKADEMIK

#### 1.1 Manajemen Periode
**Path:** `/dashboard/akademik/periode`

**Sub-menu:**
- Angkatan (List, Create, Edit, Delete)
- Semester (List, Create, Edit, Delete)
- Dwi Wulan (List, Create, Edit, Delete)

**Fitur:**
- Timeline view periode akademik
- Aktivasi/deaktivasi periode
- Status periode (BELUM_MULAI, AKTIF, SELESAI)
- Transisi otomatis antar periode

#### 1.2 Manajemen Kurikulum
**Path:** `/dashboard/akademik/kurikulum`

**Sub-menu:**
- Prodi (List, Create, Edit, Delete)
- Mata Kuliah (List, Create, Edit, Delete)
- Ruang Kelas (List, Create, Edit, Delete)

**Fitur:**
- Mata kuliah per prodi
- Prerequisite mata kuliah
- SKS management
- KKM per mata kuliah

#### 1.3 Penjadwalan
**Path:** `/dashboard/akademik/penjadwalan`

**Sub-menu:**
- Mata Kuliah Semester (Assign mata kuliah ke semester)
- Jadwal Kuliah (Calendar view)
- Ruang Kelas (Availability)

**Fitur:**
- Assign mata kuliah ke semester
- Assign dosen ke mata kuliah
- Assign ruang kelas
- Buat jadwal per hari
- Conflict detection (bentrok)
- Auto-scheduling (optional)

#### 1.4 Mahasiswa
**Path:** `/dashboard/akademik/mahasiswa`

**Sub-menu:**
- List Mahasiswa
- Enrollment (Daftar mahasiswa ke angkatan)
- Status Mahasiswa (AKTIF, CUTI, LULUS, DO, KELUAR)

**Fitur:**
- Profile mahasiswa lengkap
- Riwayat akademik
- Status enrollment per semester
- Wali kelas assignment

#### 1.5 Penilaian
**Path:** `/dashboard/akademik/penilaian`

**Sub-menu:**
- Input Nilai (per mata kuliah, per dwi wulan)
- Deskripsi Capaian
- Penilaian Dosen Wali (Soft skills & Adab)

**Fitur:**
- Input nilai per jenis asesmen
- Bulk input nilai
- Import nilai dari Excel
- Validasi KKM
- Perhitungan otomatis rata-rata

#### 1.6 Presensi
**Path:** `/dashboard/akademik/presensi`

**Sub-menu:**
- Input Presensi (per mata kuliah, per hari)
- Rekap Presensi (per mahasiswa, per mata kuliah)
- Bulk Presensi Schedule

**Fitur:**
- Input presensi harian
- Bulk input presensi
- Statistik kehadiran
- Alert untuk mahasiswa dengan kehadiran rendah

#### 1.7 Laporan
**Path:** `/dashboard/akademik/laporan`

**Sub-menu:**
- Laporan Nilai (per kelas, per dwi wulan, per semester)
- Laporan Presensi (per kelas, per dwi wulan, per semester)
- Transkrip Mahasiswa
- Statistik Akademik

**Fitur:**
- Filter by periode, prodi, angkatan
- Export PDF/Excel
- Print functionality
- Email laporan

---

## 🔗 KONEKSI ANTAR MODUL

### Flow 1: Setup Awal Semester

```
1. BUAT ANGKATAN
   ↓
2. BUAT SEMESTER ANGKATAN
   ↓
3. BUAT DWI WULAN (3x per semester)
   ↓
4. ASSIGN MATA KULIAH KE SEMESTER
   ↓
5. ASSIGN DOSEN KE MATA KULIAH
   ↓
6. ASSIGN RUANG KELAS
   ↓
7. BUAT JADWAL
   ↓
8. ENROLL MAHASISWA KE ANGKATAN
```

### Flow 2: Operasional Harian

```
1. GURU LOGIN
   ↓
2. LIHAT JADWAL HARI INI
   ↓
3. INPUT PRESENSI (per mata kuliah)
   ↓
4. INPUT NILAI (per jenis asesmen)
   ↓
5. INPUT DESKRIPSI CAPAIAN
```

### Flow 3: Wali Kelas

```
1. WALI KELAS LOGIN
   ↓
2. LIHAT DAFTAR SISWA PERWALIAN
   ↓
3. LIHAT DETAIL SISWA
   ├── Nilai (dari semua mata kuliah)
   ├── Presensi (dari semua mata kuliah)
   └── Catatan Wali
   ↓
4. INPUT PENILAIAN DOSEN WALI
   ↓
5. INPUT CATATAN WALI
```

### Flow 4: Mahasiswa/Orang Tua

```
1. LOGIN (Mahasiswa/Parent)
   ↓
2. PILIH PERIODE (Dwi Wulan)
   ↓
3. LIHAT DATA
   ├── Nilai (per mata kuliah)
   ├── Presensi (per mata kuliah)
   ├── Jadwal
   └── Transkrip
```

---

## 🛠️ LANGKAH-LANGKAH IMPLEMENTASI

### FASE 1: PERSIAPAN DATABASE (2-3 hari)

#### Step 1.1: Audit Database
- [ ] Review semua tabel dan relasi
- [ ] Identifikasi missing foreign keys
- [ ] Identifikasi data yang tidak konsisten
- [ ] Buat diagram ERD lengkap

#### Step 1.2: Perbaiki Data Integrity
- [ ] Tambah missing foreign keys
- [ ] Tambah constraints (unique, not null)
- [ ] Tambah indexes untuk performa
- [ ] Buat migration scripts

#### Step 1.3: Seed Data
- [ ] Buat data ruang kelas
- [ ] Buat data mata kuliah semester
- [ ] Link existing data ke periode yang benar

**SQL Scripts yang Dibutuhkan:**
```sql
-- 1. Tambah ruang kelas
INSERT INTO ruang_kelas (...)

-- 2. Assign mata kuliah ke semester
INSERT INTO mata_kuliah_semester (...)

-- 3. Update existing nilai & presensi
UPDATE nilai SET dwiWulanId = ...
UPDATE presensi SET dwiWulanId = ...
```

---

### FASE 2: BACKEND API (5-7 hari)

#### Step 2.1: API Manajemen Periode
**Files to Create/Update:**
- `app/api/akademik/angkatan/route.ts` (CRUD)
- `app/api/akademik/semester/route.ts` (CRUD)
- `app/api/akademik/dwi-wulan/route.ts` (CRUD)
- `app/api/akademik/periode/activate/route.ts` (Aktivasi)

**Endpoints:**
```typescript
// Angkatan
GET    /api/akademik/angkatan
POST   /api/akademik/angkatan
PUT    /api/akademik/angkatan/[id]
DELETE /api/akademik/angkatan/[id]

// Semester
GET    /api/akademik/semester
POST   /api/akademik/semester
PUT    /api/akademik/semester/[id]
DELETE /api/akademik/semester/[id]

// Dwi Wulan
GET    /api/akademik/dwi-wulan
POST   /api/akademik/dwi-wulan
PUT    /api/akademik/dwi-wulan/[id]
DELETE /api/akademik/dwi-wulan/[id]
```

#### Step 2.2: API Mata Kuliah Semester
**Files to Create/Update:**
- `app/api/akademik/mata-kuliah-semester/route.ts` (CRUD)
- `app/api/akademik/mata-kuliah-semester/assign-dosen/route.ts`
- `app/api/akademik/mata-kuliah-semester/assign-ruangan/route.ts`

**Endpoints:**
```typescript
// Mata Kuliah Semester
GET    /api/akademik/mata-kuliah-semester?semesterId=xxx
POST   /api/akademik/mata-kuliah-semester (Assign mata kuliah)
PUT    /api/akademik/mata-kuliah-semester/[id]
DELETE /api/akademik/mata-kuliah-semester/[id]

// Assign Dosen
POST   /api/akademik/mata-kuliah-semester/assign-dosen
```

#### Step 2.3: API Jadwal
**Files to Create/Update:**
- `app/api/akademik/jadwal/route.ts` (CRUD)
- `app/api/akademik/jadwal/check-conflict/route.ts`
- `app/api/akademik/jadwal/by-guru/route.ts`
- `app/api/akademik/jadwal/by-ruangan/route.ts`

**Endpoints:**
```typescript
// Jadwal
GET    /api/akademik/jadwal?date=xxx&guruId=xxx
POST   /api/akademik/jadwal
PUT    /api/akademik/jadwal/[id]
DELETE /api/akademik/jadwal/[id]

// Check Conflict
POST   /api/akademik/jadwal/check-conflict
```

#### Step 2.4: Update API Nilai & Presensi
**Files to Update:**
- `app/api/nilai/route.ts` (Tambah filter by periode)
- `app/api/presensi/route.ts` (Tambah filter by periode)

**New Features:**
- Filter by angkatan
- Filter by semester
- Filter by dwi wulan
- Filter by mata kuliah semester
- Validasi KKM
- Validasi duplicate entry

#### Step 2.5: API Enrollment
**Files to Create:**
- `app/api/akademik/enrollment/route.ts`
- `app/api/akademik/enrollment/bulk/route.ts`

**Endpoints:**
```typescript
// Enrollment
GET    /api/akademik/enrollment?angkatanId=xxx
POST   /api/akademik/enrollment (Enroll mahasiswa)
DELETE /api/akademik/enrollment/[id] (Unenroll)

// Bulk Enrollment
POST   /api/akademik/enrollment/bulk
```

---

### FASE 3: FRONTEND UI (7-10 hari)

#### Step 3.1: Manajemen Periode
**Files to Create:**
```
app/dashboard/akademik/
├── periode/
│   ├── page.tsx (Dashboard periode)
│   ├── PeriodeTimeline.tsx (Timeline view)
│   ├── angkatan/
│   │   ├── page.tsx (List angkatan)
│   │   ├── AngkatanForm.tsx (Create/Edit)
│   │   └── AngkatanCard.tsx
│   ├── semester/
│   │   ├── page.tsx (List semester)
│   │   ├── SemesterForm.tsx
│   │   └── SemesterCard.tsx
│   └── dwi-wulan/
│       ├── page.tsx (List dwi wulan)
│       ├── DwiWulanForm.tsx
│       └── DwiWulanCard.tsx
```

**Features:**
- Timeline view untuk semua periode
- Status indicator (AKTIF, SELESAI, BELUM_MULAI)
- Quick actions (Activate, Deactivate)
- Breadcrumbs navigation
- Search & filter

#### Step 3.2: Penjadwalan
**Files to Create:**
```
app/dashboard/akademik/
├── penjadwalan/
│   ├── page.tsx (Dashboard penjadwalan)
│   ├── mata-kuliah-semester/
│   │   ├── page.tsx (List & assign)
│   │   ├── AssignMataKuliahForm.tsx
│   │   └── MataKuliahSemesterCard.tsx
│   ├── jadwal/
│   │   ├── page.tsx (Calendar view)
│   │   ├── JadwalCalendar.tsx
│   │   ├── JadwalForm.tsx
│   │   └── ConflictChecker.tsx
│   └── ruangan/
│       ├── page.tsx (Availability)
│       └── RuanganAvailability.tsx
```

**Features:**
- Calendar view (daily/weekly/monthly)
- Drag & drop scheduling
- Conflict detection visual
- Color coding by mata kuliah
- Filter by guru/ruangan/kelas

#### Step 3.3: Update Menu Nilai & Presensi
**Files to Update:**
```
app/dashboard/nilai/
├── NilaiManagement.tsx (Tambah filter periode)
└── NilaiForm.tsx (Tambah validasi KKM)

app/dashboard/presensi/
├── PresensiManagement.tsx (Tambah filter periode)
└── PresensiForm.tsx (Tambah validasi duplicate)
```

**New Features:**
- Selector periode (Angkatan → Semester → Dwi Wulan)
- Filter by mata kuliah semester
- Validasi otomatis
- Bulk actions
- Import/Export

#### Step 3.4: Dashboard Akademik
**Files to Create:**
```
app/dashboard/akademik/
├── page.tsx (Dashboard utama)
├── AkademikStats.tsx (Statistik)
├── QuickActions.tsx (Quick access)
└── RecentActivity.tsx (Activity log)
```

**Features:**
- Statistik periode aktif
- Quick access ke fitur sering digunakan
- Recent activity
- Alerts & notifications
- Periode selector global

---

### FASE 4: INTEGRASI & VALIDASI (3-4 hari)

#### Step 4.1: Validasi Antar Modul
- [ ] Validasi tidak bisa input nilai tanpa mata kuliah semester
- [ ] Validasi tidak bisa input presensi tanpa jadwal
- [ ] Validasi tidak bisa delete periode yang sudah ada data
- [ ] Validasi tidak bisa assign dosen yang bentrok jadwal
- [ ] Validasi tidak bisa assign ruangan yang bentrok

#### Step 4.2: Auto-linking Data
- [ ] Nilai otomatis link ke dwi wulan aktif
- [ ] Presensi otomatis link ke dwi wulan aktif
- [ ] Jadwal otomatis link ke mata kuliah semester
- [ ] Mahasiswa otomatis link ke angkatan

#### Step 4.3: Migration Existing Data
- [ ] Script untuk migrate existing nilai
- [ ] Script untuk migrate existing presensi
- [ ] Script untuk migrate existing jadwal
- [ ] Backup data sebelum migration

---

### FASE 5: TESTING & REFINEMENT (2-3 hari)

#### Step 5.1: Testing
- [ ] Unit testing untuk API
- [ ] Integration testing
- [ ] E2E testing untuk critical flows
- [ ] Performance testing
- [ ] Security testing

#### Step 5.2: User Acceptance Testing
- [ ] Test dengan admin
- [ ] Test dengan guru
- [ ] Test dengan wali kelas
- [ ] Test dengan mahasiswa/orang tua
- [ ] Collect feedback

#### Step 5.3: Bug Fixing & Refinement
- [ ] Fix bugs dari testing
- [ ] Improve UX based on feedback
- [ ] Optimize performance
- [ ] Add missing features

---

## 📋 CHECKLIST LENGKAP

### Database & Backend
- [ ] Audit database structure
- [ ] Add missing foreign keys
- [ ] Add indexes
- [ ] Create seed data for ruang_kelas
- [ ] Create seed data for mata_kuliah_semester
- [ ] API Angkatan (CRUD)
- [ ] API Semester (CRUD)
- [ ] API Dwi Wulan (CRUD)
- [ ] API Mata Kuliah Semester (CRUD)
- [ ] API Jadwal (CRUD + conflict detection)
- [ ] API Enrollment (CRUD + bulk)
- [ ] Update API Nilai (add filters)
- [ ] Update API Presensi (add filters)
- [ ] Add validations
- [ ] Add error handling

### Frontend
- [ ] Dashboard Akademik (main)
- [ ] Manajemen Periode (Angkatan, Semester, Dwi Wulan)
- [ ] Penjadwalan (Mata Kuliah Semester, Jadwal, Ruangan)
- [ ] Update Nilai Management (add filters)
- [ ] Update Presensi Management (add filters)
- [ ] Calendar view untuk jadwal
- [ ] Conflict checker UI
- [ ] Periode selector global
- [ ] Breadcrumbs navigation
- [ ] Loading states
- [ ] Error handling
- [ ] Success notifications

### Integration
- [ ] Link nilai to dwi wulan
- [ ] Link presensi to dwi wulan
- [ ] Link jadwal to mata kuliah semester
- [ ] Auto-linking for new data
- [ ] Validation between modules
- [ ] Migration scripts for existing data

### Testing
- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] Performance tests
- [ ] UAT with users
- [ ] Bug fixes
- [ ] Documentation

---

## 🎨 UI/UX IMPROVEMENTS

### Navigation Structure
```
Dashboard
└── Akademik
    ├── 📊 Dashboard (Overview)
    ├── 📅 Periode
    │   ├── Angkatan
    │   ├── Semester
    │   └── Dwi Wulan
    ├── 📚 Kurikulum
    │   ├── Prodi
    │   ├── Mata Kuliah
    │   └── Ruang Kelas
    ├── 🗓️ Penjadwalan
    │   ├── Mata Kuliah Semester
    │   ├── Jadwal Kuliah
    │   └── Ketersediaan Ruangan
    ├── 👨‍🎓 Mahasiswa
    │   ├── List Mahasiswa
    │   ├── Enrollment
    │   └── Status Mahasiswa
    ├── 📝 Penilaian
    │   ├── Input Nilai
    │   ├── Deskripsi Capaian
    │   └── Penilaian Dosen Wali
    ├── ✅ Presensi
    │   ├── Input Presensi
    │   ├── Rekap Presensi
    │   └── Bulk Schedule
    └── 📊 Laporan
        ├── Laporan Nilai
        ├── Laporan Presensi
        ├── Transkrip
        └── Statistik
```

### Global Components
- **Periode Selector:** Dropdown di header untuk switch periode
- **Breadcrumbs:** Navigasi hierarki yang jelas
- **Quick Actions:** Floating button untuk aksi cepat
- **Notifications:** Toast untuk feedback
- **Loading States:** Skeleton screens
- **Error Boundaries:** Graceful error handling

---

## ⚠️ RISIKO & MITIGASI

### Risiko 1: Data Loss saat Migration
**Mitigasi:**
- Backup database sebelum migration
- Test migration di staging environment
- Rollback plan jika gagal
- Incremental migration (per modul)

### Risiko 2: Breaking Changes
**Mitigasi:**
- Maintain backward compatibility
- Gradual rollout
- Feature flags
- Rollback mechanism

### Risiko 3: User Confusion
**Mitigasi:**
- User training/documentation
- In-app tutorials
- Help tooltips
- Support channel

### Risiko 4: Performance Issues
**Mitigasi:**
- Load testing sebelum deploy
- Caching strategy
- Database optimization
- Monitoring & alerts

---

## 📊 ESTIMASI WAKTU & RESOURCES

### Timeline
- **Fase 1 (Database):** 2-3 hari
- **Fase 2 (Backend API):** 5-7 hari
- **Fase 3 (Frontend UI):** 7-10 hari
- **Fase 4 (Integration):** 3-4 hari
- **Fase 5 (Testing):** 2-3 hari

**Total:** 19-27 hari (3-4 minggu)

### Resources Needed
- 1 Backend Developer (Full-time)
- 1 Frontend Developer (Full-time)
- 1 QA Tester (Part-time)
- 1 Product Owner (Part-time)

### Budget Estimate
- Development: [TBD]
- Testing: [TBD]
- Training: [TBD]
- Contingency (20%): [TBD]

---

## 🚀 DEPLOYMENT PLAN

### Pre-Deployment
1. Backup production database
2. Test migration scripts in staging
3. Prepare rollback plan
4. Notify users about maintenance

### Deployment Steps
1. Enable maintenance mode
2. Backup database
3. Run migration scripts
4. Deploy new code
5. Run smoke tests
6. Disable maintenance mode
7. Monitor for issues

### Post-Deployment
1. Monitor error logs
2. Monitor performance metrics
3. Collect user feedback
4. Quick bug fixes if needed
5. Documentation update

---

## 📚 DOCUMENTATION NEEDED

### Technical Documentation
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Database schema documentation
- [ ] Architecture diagram
- [ ] Deployment guide
- [ ] Troubleshooting guide

### User Documentation
- [ ] Admin user guide
- [ ] Guru user guide
- [ ] Wali kelas user guide
- [ ] Mahasiswa user guide
- [ ] Parent user guide
- [ ] FAQ
- [ ] Video tutorials

---

## ✅ SUCCESS CRITERIA

### Technical Success
- ✅ All APIs working correctly
- ✅ No data loss during migration
- ✅ Performance meets requirements (<2s page load)
- ✅ No critical bugs
- ✅ Test coverage >80%

### Business Success
- ✅ Users can complete workflows end-to-end
- ✅ Data consistency across modules
- ✅ Reduced manual data entry
- ✅ Improved user satisfaction
- ✅ Reduced support tickets

### User Success
- ✅ Easy to navigate
- ✅ Clear feedback on actions
- ✅ Fast response times
- ✅ Intuitive workflows
- ✅ Helpful error messages

---

**END OF DOCUMENT**

**Next Steps:**
1. Review & approve this plan
2. Setup development environment
3. Start Fase 1 (Database preparation)
4. Daily standup meetings
5. Weekly progress review
