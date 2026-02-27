# Implementasi Sistem Wali Kelas

## 🎯 Overview

Sistem wali kelas memungkinkan:
1. ✅ Guru bisa ditunjuk sebagai wali kelas
2. ✅ Guru wali punya siswa perwalian dari berbagai kelas
3. ✅ Guru wali bisa input catatan untuk siswa
4. ✅ Guru pengajar bisa lihat catatan dari wali kelas
5. ✅ Laporan khusus untuk wali kelas
6. ✅ Assignment wali kelas bisa berubah

## 📊 Database Schema Changes

### 1. Update Table `users`
```sql
-- Add column isWaliKelas
ALTER TABLE users ADD COLUMN "isWaliKelas" BOOLEAN DEFAULT false;
```

### 2. Create Table `catatan_wali_kelas`
```sql
CREATE TABLE catatan_wali_kelas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "siswaId" UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  "guruWaliId" UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kategori VARCHAR(50) NOT NULL,
  judul VARCHAR(255) NOT NULL,
  isi TEXT NOT NULL,
  "isPublic" BOOLEAN DEFAULT true,
  "tahunAjaran" VARCHAR(20),
  semester VARCHAR(50),
  "createdAt" TIMESTAMP DEFAULT NOW(),
  "updatedAt" TIMESTAMP DEFAULT NOW(),
  "deletedAt" TIMESTAMP
);

-- Add indexes
CREATE INDEX idx_catatan_siswa ON catatan_wali_kelas("siswaId");
CREATE INDEX idx_catatan_guru_wali ON catatan_wali_kelas("guruWaliId");
CREATE INDEX idx_catatan_kategori ON catatan_wali_kelas(kategori);
```

## 🔄 Migration Steps

### Step 1: Run Prisma Migration
```bash
npx prisma migrate dev --name add_wali_kelas_system
```

### Step 2: Generate Prisma Client
```bash
npx prisma generate
```

### Step 3: Assign Guru Wali (Manual)
```sql
-- Set guru tertentu sebagai wali kelas
UPDATE users 
SET "isWaliKelas" = true 
WHERE role = 'GURU' 
AND email IN (
  'junaedy.alfan@example.com',
  'atie.aflahah@example.com'
);

-- Assign siswa ke guru wali
UPDATE users 
SET "guruWaliId" = (
  SELECT id FROM users 
  WHERE email = 'junaedy.alfan@example.com'
)
WHERE role = 'MAHASISWA'
AND email IN (
  'abdullah.revo@example.com',
  'andi.indra@example.com',
  'dzaky.rabbani@example.com'
);
```

## 🎨 UI Components to Build

### 1. **Admin: Assign Wali Kelas**
**Path**: `/dashboard/wali-kelas/assign`

**Features**:
- List semua guru
- Checkbox untuk set sebagai wali kelas
- Assign siswa ke guru wali
- Bulk assign siswa

**API Endpoints**:
```typescript
POST   /api/wali-kelas/assign
PUT    /api/wali-kelas/update
DELETE /api/wali-kelas/remove
GET    /api/wali-kelas/list
```

---

### 2. **Guru Wali: Dashboard Perwalian**
**Path**: `/dashboard/perwalian`

**Features**:
- List siswa perwalian
- Summary per siswa:
  - Kehadiran (%)
  - Nilai rata-rata
  - Catatan terbaru
- Quick actions:
  - Tambah catatan
  - Lihat detail siswa
  - Export laporan

**API Endpoints**:
```typescript
GET /api/perwalian/siswa          // List siswa perwalian
GET /api/perwalian/siswa/[id]     // Detail siswa
GET /api/perwalian/summary        // Summary perwalian
```

---

### 3. **Guru Wali: Catatan Siswa**
**Path**: `/dashboard/perwalian/catatan`

**Features**:
- Form input catatan:
  - Pilih siswa
  - Kategori (Akademik, Perilaku, Kehadiran, Umum)
  - Judul
  - Isi catatan
  - Public/Private
- List catatan yang sudah dibuat
- Edit/Delete catatan
- Filter by siswa, kategori, tanggal

**API Endpoints**:
```typescript
POST   /api/catatan-wali/create
GET    /api/catatan-wali          // List catatan
GET    /api/catatan-wali/[id]     // Detail catatan
PUT    /api/catatan-wali/update
DELETE /api/catatan-wali/delete
```

---

### 4. **Guru Pengajar: Lihat Catatan Wali**
**Path**: `/dashboard/makul-ajar/[id]` (tab baru)

**Features**:
- Tab "Catatan Wali Kelas"
- List siswa di kelas
- Untuk setiap siswa, tampilkan:
  - Catatan dari wali kelas (yang public)
  - Filter by kategori
  - Sorted by tanggal terbaru

**API Endpoints**:
```typescript
GET /api/catatan-wali/siswa/[siswaId]  // Catatan untuk siswa tertentu
```

---

### 5. **Guru Wali: Laporan Perwalian**
**Path**: `/dashboard/perwalian/laporan`

**Features**:
- Filter by tahun ajaran, semester
- Export PDF/Excel
- Isi laporan:
  - Data siswa perwalian
  - Rekap kehadiran
  - Rekap nilai
  - Catatan penting
  - Aspek penilaian (10 aspek)

**API Endpoints**:
```typescript
GET /api/perwalian/laporan        // Generate laporan
GET /api/perwalian/export/pdf     // Export PDF
GET /api/perwalian/export/excel   // Export Excel
```

---

### 6. **Guru Wali: Detail Siswa Perwalian**
**Path**: `/dashboard/perwalian/siswa/[id]`

**Features**:
- Profile siswa
- Tabs:
  1. **Overview**
     - Kehadiran (chart)
     - Nilai (chart)
     - Aspek penilaian
  2. **Nilai Per Mata Kuliah**
     - List semua mata kuliah
     - Nilai per jenis asesmen
     - Deskripsi capaian dari pengajar
  3. **Presensi**
     - Calendar view
     - Summary per bulan
  4. **Catatan**
     - Catatan dari wali kelas
     - Form tambah catatan baru
  5. **Aspek Penilaian**
     - Form input 10 aspek
     - History aspek per semester

**API Endpoints**:
```typescript
GET /api/perwalian/siswa/[id]/overview
GET /api/perwalian/siswa/[id]/nilai
GET /api/perwalian/siswa/[id]/presensi
GET /api/perwalian/siswa/[id]/catatan
GET /api/perwalian/siswa/[id]/aspek
```

## 📋 API Routes Structure

```
app/api/
├── wali-kelas/
│   ├── assign/route.ts          # POST: Assign guru sebagai wali
│   ├── update/route.ts          # PUT: Update assignment
│   ├── remove/route.ts          # DELETE: Remove wali kelas
│   └── route.ts                 # GET: List wali kelas
│
├── perwalian/
│   ├── siswa/
│   │   ├── route.ts             # GET: List siswa perwalian
│   │   └── [id]/
│   │       ├── route.ts         # GET: Detail siswa
│   │       ├── overview/route.ts
│   │       ├── nilai/route.ts
│   │       ├── presensi/route.ts
│   │       ├── catatan/route.ts
│   │       └── aspek/route.ts
│   ├── summary/route.ts         # GET: Summary perwalian
│   ├── laporan/route.ts         # GET: Generate laporan
│   └── export/
│       ├── pdf/route.ts         # GET: Export PDF
│       └── excel/route.ts       # GET: Export Excel
│
└── catatan-wali/
    ├── create/route.ts          # POST: Create catatan
    ├── update/route.ts          # PUT: Update catatan
    ├── delete/route.ts          # DELETE: Delete catatan
    ├── siswa/[siswaId]/route.ts # GET: Catatan untuk siswa
    └── route.ts                 # GET: List catatan
```

## 🔐 Authorization Rules

### Admin
- ✅ Assign/remove wali kelas
- ✅ Lihat semua catatan (termasuk private)
- ✅ Lihat semua laporan

### Guru Wali
- ✅ Lihat siswa perwaliannya
- ✅ Input catatan untuk siswa perwaliannya
- ✅ Edit/delete catatan sendiri
- ✅ Lihat nilai & presensi siswa perwaliannya
- ✅ Input aspek penilaian
- ✅ Generate laporan perwalian
- ❌ Tidak bisa lihat siswa bukan perwaliannya

### Guru Pengajar (bukan wali)
- ✅ Lihat catatan public dari wali kelas
- ✅ Lihat catatan untuk siswa di kelasnya
- ❌ Tidak bisa input catatan wali
- ❌ Tidak bisa lihat catatan private

### Mahasiswa
- ✅ Lihat catatan public untuk dirinya
- ❌ Tidak bisa lihat catatan private
- ❌ Tidak bisa input catatan

## 🎨 UI/UX Design

### Menu Structure

**Sidebar untuk Guru Wali:**
```
Dashboard
├── Makul Ajar (existing)
├── Profile (existing)
└── Perwalian (NEW)
    ├── Dashboard Perwalian
    ├── Siswa Perwalian
    ├── Catatan
    └── Laporan
```

**Sidebar untuk Admin:**
```
Dashboard
├── User Management
├── Wali Kelas (NEW)
│   ├── Assign Wali Kelas
│   └── Manage Perwalian
├── Program Studi
├── Mata Kuliah
└── Ruang Kelas
```

### Color Coding

**Kategori Catatan:**
- 🔵 Akademik: Blue
- 🟡 Perilaku: Yellow
- 🟢 Kehadiran: Green
- ⚪ Umum: Gray

**Status Siswa:**
- 🟢 Baik: Kehadiran >80%, Nilai >75
- 🟡 Perlu Perhatian: Kehadiran 60-80%, Nilai 60-75
- 🔴 Perlu Tindakan: Kehadiran <60%, Nilai <60

## 📊 Sample Data

### Assign Guru Wali
```sql
-- Set 2 guru sebagai wali kelas
UPDATE users SET "isWaliKelas" = true 
WHERE email IN (
  'junaedy.alfan@example.com',
  'atie.aflahah@example.com'
);

-- Assign siswa ke Ust. Junaedy (6 siswa)
UPDATE users SET "guruWaliId" = (
  SELECT id FROM users WHERE email = 'junaedy.alfan@example.com'
)
WHERE email IN (
  'abdullah.revo@example.com',
  'andi.indra@example.com',
  'dzaky.rabbani@example.com',
  'hasbi.bezgy@example.com',
  'ifadus.syahidin@example.com',
  'moh.musa@example.com'
);

-- Assign siswa ke Ustzh. Atie (6 siswa)
UPDATE users SET "guruWaliId" = (
  SELECT id FROM users WHERE email = 'atie.aflahah@example.com'
)
WHERE email IN (
  'moh.nauval@example.com',
  'moh.salman@example.com',
  'muh.fikri@example.com',
  'muh.ranaufal@example.com',
  'sayyid.naabih@example.com',
  'alika.gazella@example.com'
);
```

## 🚀 Implementation Priority

### Phase 1: Core Features (Week 1-2)
1. ✅ Database migration
2. ✅ API: Assign wali kelas
3. ✅ API: List siswa perwalian
4. ✅ UI: Admin assign wali kelas
5. ✅ UI: Guru wali dashboard

### Phase 2: Catatan System (Week 3)
1. ✅ API: CRUD catatan wali
2. ✅ UI: Form input catatan
3. ✅ UI: List catatan
4. ✅ UI: Guru pengajar lihat catatan

### Phase 3: Reporting (Week 4)
1. ✅ API: Summary perwalian
2. ✅ API: Detail siswa perwalian
3. ✅ UI: Laporan perwalian
4. ✅ Export PDF/Excel

### Phase 4: Advanced Features (Week 5+)
1. ✅ Dashboard analytics
2. ✅ Notification system
3. ✅ Mobile responsive
4. ✅ Bulk operations

## 📝 Next Steps

1. **Run Migration**
   ```bash
   npx prisma migrate dev --name add_wali_kelas_system
   npx prisma generate
   ```

2. **Assign Sample Data**
   - Run SQL untuk assign guru wali
   - Assign siswa ke guru wali

3. **Build API Routes**
   - Start dengan `/api/wali-kelas`
   - Then `/api/perwalian`
   - Then `/api/catatan-wali`

4. **Build UI Components**
   - Admin: Assign wali kelas page
   - Guru Wali: Dashboard perwalian
   - Guru Wali: Catatan page

Apakah Anda ingin saya mulai implementasi dari Phase 1? 🚀
