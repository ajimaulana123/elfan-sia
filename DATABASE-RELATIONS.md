# 🗄️ RELASI TABEL DATABASE

**Database**: PostgreSQL (Supabase)  
**ORM**: Prisma  
**Total Tables**: 15 tables

---

## 📊 DIAGRAM RELASI UTAMA

```
┌─────────────────────────────────────────────────────────────────┐
│                          USER (Central)                          │
│  - id (PK)                                                       │
│  - email, password, role                                         │
│  - isWaliKelas, guruWaliId (FK → User)                          │
└──────────────────┬──────────────────────────────────────────────┘
                   │
    ┌──────────────┼──────────────┬──────────────┬────────────────┐
    │              │              │              │                │
    ▼              ▼              ▼              ▼                ▼
┌─────────┐  ┌──────────┐  ┌─────────┐  ┌──────────┐  ┌──────────────┐
│ Profile │  │  Nilai   │  │Presensi │  │Deskripsi │  │Catatan Wali  │
│  Staff  │  │          │  │         │  │ Capaian  │  │    Kelas     │
└─────────┘  └────┬─────┘  └────┬────┘  └────┬─────┘  └──────────────┘
┌─────────┐       │             │            │
│ Profile │       │             │            │
│Mahasiswa│       │             │            │
└────┬────┘       │             │            │
     │            │             │            │
     ▼            ▼             ▼            ▼
┌─────────┐  ┌──────────────────────────────────┐
│  Prodi  │  │      Mata Kuliah (Central)       │
└─────────┘  │  - id (PK)                       │
             │  - code, nama, sks, blokKe       │
             └──────────────┬───────────────────┘
                            │
                ┌───────────┼───────────┐
                │           │           │
                ▼           ▼           ▼
         ┌──────────┐  ┌────────┐  ┌────────┐
         │Pengajaran│  │ Nilai  │  │Presensi│
         │MataKuliah│  │        │  │        │
         └──────────┘  └────────┘  └────────┘
```

---

## 🔗 RELASI DETAIL PER TABEL

### 1. **User** (Tabel Pusat)

**Primary Key**: `id` (UUID)

**Relations OUT** (User → Other Tables):
```
User (1) ──→ (1) ProfileStaff
User (1) ──→ (1) ProfileMahasiswa
User (1) ──→ (N) Nilai (sebagai Siswa)
User (1) ──→ (N) Nilai (sebagai Guru)
User (1) ──→ (N) Presensi (sebagai Siswa)
User (1) ──→ (N) Presensi (sebagai Guru)
User (1) ──→ (N) DeskripsiCapaian (sebagai Siswa)
User (1) ──→ (N) DeskripsiCapaian (sebagai Guru)
User (1) ──→ (N) PengajaranMataKuliah (sebagai Guru)
User (1) ──→ (N) catatan_wali_kelas (sebagai Siswa)
User (1) ──→ (N) catatan_wali_kelas (sebagai Guru Wali)
User (1) ──→ (N) PenilaianDosenWali (sebagai Siswa)
User (1) ──→ (N) PenilaianDosenWali (sebagai Guru Wali)
User (1) ──→ (N) ParentAccess
User (1) ──→ (N) User (Self-relation: guruWaliId)
```

**Self-Relation**:
```
User.guruWaliId → User.id
(Siswa memiliki Guru Wali)
```

**Fields**:
- `id`: UUID (PK)
- `email`: String (Unique)
- `password`: String (Hashed)
- `role`: Enum (ADMIN, KARYAWAN, MAHASISWA, GURU)
- `isWaliKelas`: Boolean (default: false)
- `guruWaliId`: UUID (FK → User.id) - Self-relation

---

### 2. **ProfileStaff** (Profile untuk Staff/Guru)

**Primary Key**: `id` (UUID)  
**Foreign Key**: `userId` → `User.id` (Unique, Cascade Delete)

**Relations**:
```
ProfileStaff (1) ←─ (1) User
```

**Fields**:
- Data Umum: nik, namaLengkap, telepon, alamat, tempatLahir, tanggalLahir, jenisKelamin, fotoProfil
- Data Staff: nip (Unique), gelarDepan, gelarBelakang, jabatan, statusKepegawaian, tanggalMasuk, tanggalKeluar

---

### 3. **ProfileMahasiswa** (Profile untuk Mahasiswa)

**Primary Key**: `id` (UUID)  
**Foreign Keys**: 
- `userId` → `User.id` (Unique, Cascade Delete)
- `prodiId` → `Prodi.id`

**Relations**:
```
ProfileMahasiswa (1) ←─ (1) User
ProfileMahasiswa (N) ──→ (1) Prodi
```

**Fields**:
- Data Umum: nik, namaLengkap, telepon, alamat, tempatLahir, tanggalLahir, jenisKelamin, fotoProfil
- Data Mahasiswa: nim (Unique), prodiId, angkatan, semester, statusMahasiswa

---

### 4. **Prodi** (Program Studi)

**Primary Key**: `id` (UUID)

**Relations**:
```
Prodi (1) ←─ (N) ProfileMahasiswa
```

**Fields**:
- `code`: String (Unique)
- `nama`: String
- `jenjang`: String
- `status`: Boolean
- `deletedAt`: DateTime (Soft Delete)

---

### 5. **MataKuliah** (Mata Kuliah)

**Primary Key**: `id` (UUID)

**Relations**:
```
MataKuliah (1) ←─ (N) Nilai
MataKuliah (1) ←─ (N) Presensi
MataKuliah (1) ←─ (N) DeskripsiCapaian
MataKuliah (1) ←─ (N) PengajaranMataKuliah
```

**Fields**:
- `code`: String (Unique)
- `nama`: String
- `sks`: Int
- `blokKe`: String
- `status`: Boolean
- `deletedAt`: DateTime (Soft Delete)

---

### 6. **PengajaranMataKuliah** (Guru mengajar Mata Kuliah)

**Primary Key**: `id` (UUID)  
**Foreign Keys**:
- `guruId` → `User.id` (Cascade Delete)
- `mataKuliahId` → `MataKuliah.id` (Cascade Delete)

**Relations**:
```
PengajaranMataKuliah (N) ──→ (1) User (Guru)
PengajaranMataKuliah (N) ──→ (1) MataKuliah
```

**Fields**:
- `semester`: String
- `tahunAjaran`: String
- `jumlahSiswa`: Int
- `keterangan`: String
- `status`: Boolean
- `deletedAt`: DateTime (Soft Delete)

---

### 7. **Nilai** (Penilaian Siswa)

**Primary Key**: `id` (UUID)  
**Foreign Keys**:
- `siswaId` → `User.id` (Cascade Delete)
- `guruId` → `User.id` (Cascade Delete)
- `mataKuliahId` → `MataKuliah.id` (Cascade Delete)

**Relations**:
```
Nilai (N) ──→ (1) User (Siswa)
Nilai (N) ──→ (1) User (Guru)
Nilai (N) ──→ (1) MataKuliah
```

**Fields**:
- `jenisAsesmen`: Enum (FORMATIF, KOMPETENSI, PORTOFOLIO)
- `nilai`: Float
- `keterangan`: String
- `deletedAt`: DateTime (Soft Delete)

**Indexes**:
- `siswaId`
- `mataKuliahId`
- `guruId`

---

### 8. **Presensi** (Kehadiran Siswa)

**Primary Key**: `id` (UUID)  
**Foreign Keys**:
- `siswaId` → `User.id` (Cascade Delete)
- `guruId` → `User.id` (Cascade Delete)
- `mataKuliahId` → `MataKuliah.id` (Cascade Delete)

**Relations**:
```
Presensi (N) ──→ (1) User (Siswa)
Presensi (N) ──→ (1) User (Guru)
Presensi (N) ──→ (1) MataKuliah
```

**Fields**:
- `tanggal`: Date
- `status`: Enum (HADIR, SAKIT, IZIN, ALFA)
- `keterangan`: String
- `deletedAt`: DateTime (Soft Delete)

**Indexes**:
- `siswaId`
- `mataKuliahId`
- `guruId`
- `tanggal`

---

### 9. **DeskripsiCapaian** (Deskripsi Pencapaian Siswa)

**Primary Key**: `id` (UUID)  
**Foreign Keys**:
- `siswaId` → `User.id` (Cascade Delete)
- `guruId` → `User.id` (Cascade Delete)
- `mataKuliahId` → `MataKuliah.id` (Cascade Delete)

**Relations**:
```
DeskripsiCapaian (N) ──→ (1) User (Siswa)
DeskripsiCapaian (N) ──→ (1) User (Guru)
DeskripsiCapaian (N) ──→ (1) MataKuliah
```

**Fields**:
- `deskripsi`: String
- `catatan`: Text

**Unique Constraint**: `[siswaId, mataKuliahId, guruId]`

**Indexes**:
- `siswaId`
- `mataKuliahId`

---

### 10. **catatan_wali_kelas** (Catatan Wali Kelas)

**Primary Key**: `id` (UUID)  
**Foreign Keys**:
- `siswaId` → `User.id` (Cascade Delete)
- `guruWaliId` → `User.id` (Cascade Delete)

**Relations**:
```
catatan_wali_kelas (N) ──→ (1) User (Siswa)
catatan_wali_kelas (N) ──→ (1) User (Guru Wali)
```

**Fields**:
- `kategori`: String (max 50)
- `judul`: String (max 255)
- `isi`: Text
- `isPublic`: Boolean (default: true)
- `tahunAjaran`: String (max 20)
- `semester`: String (max 50)
- `deletedAt`: DateTime (Soft Delete)

**Indexes**:
- `siswaId`
- `guruWaliId`
- `kategori`

---

### 11. **PenilaianDosenWali** (Penilaian Soft Skills & Adab)

**Primary Key**: `id` (UUID)  
**Foreign Keys**:
- `siswaId` → `User.id` (Cascade Delete)
- `guruWaliId` → `User.id` (Cascade Delete)

**Relations**:
```
PenilaianDosenWali (N) ──→ (1) User (Siswa)
PenilaianDosenWali (N) ──→ (1) User (Guru Wali)
```

**Fields**:
- `tahunAjaran`: String (max 20)
- `semester`: String (max 50)
- **Aspek Kepribadian** (10 aspek): kemandirian, tanggungJawab, komunikasi, berpikirKritis, keberanian, kedisiplinan, adaptasi, pemecahanMasalah, inisiatif, kolaborasi
- `keaktifan`: JSONB
- `catatanDosen`: Text
- **Aspek Adab** (3 aspek): adabKepadaAllah, adabKepadaIlmu, adabKepadaLingkungan (dengan deskripsi masing-masing)
- `catatanMusyrif`: Text
- `deletedAt`: DateTime (Soft Delete)

**Unique Constraint**: `[siswaId, tahunAjaran, semester]`

**Indexes**:
- `siswaId`
- `guruWaliId`
- `[tahunAjaran, semester]`

---

### 12. **ParentAccess** (Akses Orang Tua)

**Primary Key**: `id` (UUID)  
**Foreign Key**: `siswaId` → `User.id` (Cascade Delete)

**Relations**:
```
ParentAccess (N) ──→ (1) User (Siswa)
ParentAccess (1) ──→ (N) ParentAccessLog
```

**Fields**:
- `namaOrangTua`: String (max 255)
- `hubungan`: String (max 50) - Ayah, Ibu, Wali
- `telepon`: String (max 20)
- `email`: String (max 255)
- `accessToken`: String (max 64, Unique)
- `isActive`: Boolean (default: true)
- `lastAccessAt`: DateTime
- `expiresAt`: DateTime

**Indexes**:
- `siswaId`
- `accessToken`
- `isActive`

---

### 13. **ParentAccessLog** (Log Akses Orang Tua)

**Primary Key**: `id` (UUID)  
**Foreign Key**: `parentAccessId` → `ParentAccess.id` (Cascade Delete)

**Relations**:
```
ParentAccessLog (N) ──→ (1) ParentAccess
```

**Fields**:
- `action`: String (max 100) - view_profile, view_grades, view_attendance
- `ipAddress`: String (max 45)
- `userAgent`: Text
- `accessedAt`: DateTime

**Indexes**:
- `parentAccessId`
- `accessedAt`

---

### 14. **RuangKelas** (Ruang Kelas)

**Primary Key**: `id` (UUID)

**Relations**: None (Standalone table)

**Fields**:
- `namaRuangan`: String
- `kapasitas`: Int
- `lokasi`: String
- `status`: Boolean
- `deletedAt`: DateTime (Soft Delete)

**Status**: ⚠️ Belum digunakan dalam relasi

---

### 15. **TahunAjaran** (Tahun Ajaran)

**Primary Key**: `id` (UUID)

**Relations**: None (Standalone table)

**Fields**:
- `tahun`: String (max 20) - Format: "2024/2025"
- `semester`: String (max 50) - Format: "Dwi Wulan 1", "Dwi Wulan 2"
- `tanggalMulai`: Date
- `tanggalSelesai`: Date
- `isActive`: Boolean (default: false)
- `keterangan`: Text

**Unique Constraint**: `[tahun, semester]`

**Indexes**:
- `isActive`
- `[tahun, semester]`

**Status**: ⚠️ Belum digunakan dalam relasi dengan tabel lain

---

## 🔍 ANALISIS RELASI

### ✅ Relasi yang Sudah Baik

1. **User sebagai Central Hub**
   - Semua tabel utama terhubung ke User
   - Self-relation untuk Guru Wali berfungsi baik
   - Cascade delete sudah tepat

2. **Profile Split (Staff & Mahasiswa)**
   - Pemisahan profile sudah benar
   - One-to-one relationship dengan User
   - Cascade delete untuk data integrity

3. **Akademik (Nilai, Presensi, Deskripsi)**
   - Relasi triple (Siswa, Guru, MataKuliah) sudah lengkap
   - Indexes sudah optimal
   - Soft delete implemented

4. **Parent Access**
   - Relasi dengan User (Siswa) sudah benar
   - Access logging implemented
   - Token-based access control

---

## ⚠️ Masalah & Rekomendasi

### 1. **RuangKelas - Tidak Terhubung**

**Masalah**:
```
RuangKelas (Standalone) ❌ Tidak ada relasi
```

**Rekomendasi**:
```sql
-- Tambah relasi ke PengajaranMataKuliah
ALTER TABLE pengajaran_mata_kuliah 
ADD COLUMN ruang_kelas_id UUID REFERENCES ruang_kelas(id);

-- Atau tambah tabel Jadwal
CREATE TABLE jadwal (
  id UUID PRIMARY KEY,
  pengajaran_id UUID REFERENCES pengajaran_mata_kuliah(id),
  ruang_kelas_id UUID REFERENCES ruang_kelas(id),
  hari VARCHAR(20),
  jam_mulai TIME,
  jam_selesai TIME
);
```

---

### 2. **TahunAjaran - Tidak Terhubung**

**Masalah**:
```
TahunAjaran (Standalone) ❌ Tidak ada FK dari tabel lain
```

**Rekomendasi**:
```sql
-- Tambah tahunAjaranId ke tabel yang relevan
ALTER TABLE nilai ADD COLUMN tahun_ajaran_id UUID REFERENCES tahun_ajaran(id);
ALTER TABLE presensi ADD COLUMN tahun_ajaran_id UUID REFERENCES tahun_ajaran(id);
ALTER TABLE pengajaran_mata_kuliah ADD COLUMN tahun_ajaran_id UUID REFERENCES tahun_ajaran(id);
```

---

### 3. **Nilai & Presensi - Missing Period Reference**

**Masalah**:
- Nilai dan Presensi tidak terhubung ke periode akademik
- Sulit filter by semester/dwi wulan

**Rekomendasi**:
```sql
-- Tambah dwiWulanId atau tahunAjaranId
ALTER TABLE nilai ADD COLUMN dwi_wulan_id UUID;
ALTER TABLE presensi ADD COLUMN dwi_wulan_id UUID;

-- Atau gunakan TahunAjaran yang sudah ada
ALTER TABLE nilai ADD COLUMN tahun_ajaran_id UUID REFERENCES tahun_ajaran(id);
ALTER TABLE presensi ADD COLUMN tahun_ajaran_id UUID REFERENCES tahun_ajaran(id);
```

---

### 4. **Missing Mata Kuliah Semester**

**Masalah**:
- Tidak ada tabel untuk assign mata kuliah ke semester tertentu
- PengajaranMataKuliah hanya string semester (tidak relational)

**Rekomendasi**:
```sql
CREATE TABLE mata_kuliah_semester (
  id UUID PRIMARY KEY,
  mata_kuliah_id UUID REFERENCES mata_kuliah(id),
  tahun_ajaran_id UUID REFERENCES tahun_ajaran(id),
  dosen_id UUID REFERENCES users(id),
  ruang_kelas_id UUID REFERENCES ruang_kelas(id),
  status BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 📈 STATISTIK RELASI

### Relasi per Tabel

| Tabel | Relations OUT | Relations IN | Total |
|-------|---------------|--------------|-------|
| User | 13 | 1 (self) | 14 |
| MataKuliah | 0 | 4 | 4 |
| ProfileMahasiswa | 1 | 1 | 2 |
| ProfileStaff | 0 | 1 | 1 |
| Prodi | 0 | 1 | 1 |
| Nilai | 3 | 0 | 3 |
| Presensi | 3 | 0 | 3 |
| DeskripsiCapaian | 3 | 0 | 3 |
| PengajaranMataKuliah | 2 | 0 | 2 |
| catatan_wali_kelas | 2 | 0 | 2 |
| PenilaianDosenWali | 2 | 0 | 2 |
| ParentAccess | 1 | 1 | 2 |
| ParentAccessLog | 1 | 0 | 1 |
| RuangKelas | 0 | 0 | 0 ⚠️ |
| TahunAjaran | 0 | 0 | 0 ⚠️ |

### Cascade Delete

**Tables with Cascade Delete**: 13/15
- ✅ ProfileStaff, ProfileMahasiswa
- ✅ Nilai, Presensi, DeskripsiCapaian
- ✅ PengajaranMataKuliah
- ✅ catatan_wali_kelas
- ✅ PenilaianDosenWali
- ✅ ParentAccess, ParentAccessLog

### Soft Delete

**Tables with Soft Delete**: 10/15
- ✅ Prodi, MataKuliah, RuangKelas
- ✅ Nilai, Presensi
- ✅ PengajaranMataKuliah
- ✅ catatan_wali_kelas
- ✅ PenilaianDosenWali

---

## 🎯 Rekomendasi Prioritas

### HIGH PRIORITY 🔴

1. **Hubungkan RuangKelas**
   - Tambah relasi ke Jadwal atau PengajaranMataKuliah
   - Estimasi: 1-2 hari

2. **Hubungkan TahunAjaran**
   - Tambah FK ke Nilai, Presensi, PengajaranMataKuliah
   - Estimasi: 2-3 hari

3. **Buat Tabel MataKuliahSemester**
   - Proper assignment mata kuliah ke semester
   - Estimasi: 2-3 hari

### MEDIUM PRIORITY 🟡

4. **Tambah Indexes**
   - Add composite indexes untuk query optimization
   - Estimasi: 1 hari

5. **Add Constraints**
   - Unique constraints untuk prevent duplicates
   - Estimasi: 1 hari

### LOW PRIORITY 🟢

6. **Documentation**
   - ERD diagram visual
   - API documentation
   - Estimasi: 2-3 hari

---

**Last Updated**: 6 Maret 2026  
**Total Tables**: 15  
**Total Relations**: 45+  
**Status**: ⚠️ Needs improvement (RuangKelas, TahunAjaran)
