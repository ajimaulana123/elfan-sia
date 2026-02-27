/remove
- [ ] GET /api/guru-wali/mahasiswa
- [ ] POST /api/aspek-penilaian/create
- [ ] PUT /api/aspek-penilaian/update
- [ ] GET /api/aspek-penilaian
- [ ] GET /api/guru-wali/laporan

### Phase 3: UI Components
- [ ] Dashboard Guru Wali
- [ ] Form Aspek Penilaian
- [ ] List Mahasiswa Perwalian
- [ ] Laporan Perwalian
- [ ] Admin: Assign Mahasiswa

---

**Schema update complete! Ready for migration.** 🚀
 kehadiran mahasiswa perwaliannya
- ✅ Generate laporan mahasiswa perwaliannya

### Guru Wali TIDAK dapat:
- ❌ Lihat/edit data mahasiswa yang bukan perwaliannya
- ❌ Assign/remove mahasiswa (hanya Admin)
- ❌ Edit aspek penilaian yang dibuat guru wali lain

### Admin dapat:
- ✅ Assign mahasiswa ke guru wali
- ✅ Transfer mahasiswa antar guru wali
- ✅ Lihat semua data perwalian
- ✅ Edit/delete aspek penilaian

---

## 📝 Next Steps

### Phase 2: API Routes
- [ ] POST /api/guru-wali/assign
- [ ] DELETE /api/guru-walihasiswa hanya bisa punya 1 guru wali
- ✅ Satu guru bisa punya banyak mahasiswa perwalian

### Aspek Penilaian:
- ✅ Hanya guru wali yang bisa input aspek mahasiswanya
- ✅ Unique per mahasiswa, tahun ajaran, dan semester
- ✅ Nilai aspek harus A, B, C, atau D
- ✅ Semua aspek optional (bisa diisi bertahap)

---

## 🔐 Authorization

### Guru Wali dapat:
- ✅ Lihat semua data mahasiswa perwaliannya
- ✅ Input/update aspek penilaian mahasiswa perwaliannya
- ✅ Lihat nilai semua mapel mahasiswa perwaliannya
- ✅ LihatgJawab: "A",
    // ... aspek lainnya
    catatan: "Mahasiswa sangat baik"
  }
})
```

### 4. Get Aspek Penilaian Mahasiswa
```typescript
const aspek = await prisma.aspekPenilaian.findMany({
  where: { mahasiswaId },
  include: {
    guruWali: {
      include: { profile: true }
    }
  },
  orderBy: { createdAt: 'desc' }
})
```

---

## ✅ Validation Rules

### Guru Wali Assignment:
- ✅ Hanya mahasiswa (role: MAHASISWA) yang bisa punya guruWaliId
- ✅ guruWaliId harus point ke user dengan role: GURU
- ✅ Satu mat
await prisma.user.update({
  where: { id: mahasiswaId },
  data: { guruWaliId: guruId }
})
```

### 2. Get Mahasiswa Perwalian
```typescript
const guru = await prisma.user.findUnique({
  where: { id: guruId },
  include: {
    mahasiswaPerwalian: {
      include: { profile: true }
    }
  }
})
```

### 3. Input Aspek Penilaian
```typescript
await prisma.aspekPenilaian.create({
  data: {
    mahasiswaId,
    guruWaliId,
    tahunAjaran: "2024/2025",
    semester: "Ganjil",
    kemandirian: "A",
    tanggunn
{
  "id": "aspek-uuid-1",
  "mahasiswaId": "mhs-uuid-1",
  "guruWaliId": "guru-uuid-123",
  "tahunAjaran": "2024/2025",
  "semester": "Ganjil",
  "kemandirian": "A",
  "tanggungJawab": "A",
  "komunikasi": "A",
  "berpikirKritis": "A",
  "keberanian": "A",
  "kedisiplinan": "B",
  "adaptasi": "A",
  "pemecahanMasalah": "B",
  "inisiatif": "B",
  "kolaborasi": "A",
  "catatan": "Mahasiswa sangat aktif dan bertanggung jawab"
}
```

---

## 🎯 Use Cases

### 1. Assign Mahasiswa ke Guru Wali
```typescripqi.alfath@example.com",
  "role": "GURU",
  "guruWaliId": null,
  "mahasiswaPerwalian": [
    { "id": "mhs-uuid-1", "email": "abdullah.revo@example.com" },
    { "id": "mhs-uuid-2", "email": "dzaky.rabbani@example.com" }
  ]
}
```

**User (Mahasiswa):**
```json
{
  "id": "mhs-uuid-1",
  "email": "abdullah.revo@example.com",
  "role": "MAHASISWA",
  "guruWaliId": "guru-uuid-123",
  "guruWali": {
    "id": "guru-uuid-123",
    "email": "haqqi.alfath@example.com"
  }
}
```

**AspekPenilaian:**
```jsolaian records
```

### Contoh Data

**User (Guru Wali):**
```json
{
  "id": "guru-uuid-123",
  "email": "haqma
```bash
npx prisma studio
```

Cek:
- ✅ Tabel `aspek_penilaian` sudah ada
- ✅ Kolom `guruWaliId` di tabel `users` sudah ada
- ✅ Enum `NilaiAspek` sudah ada

---

## 📊 Struktur Data

### Relasi Guru Wali - Mahasiswa

```
GURU (role: GURU)
  └─ mahasiswaPerwalian (One-to-Many)
      ├─ Mahasiswa 1 (guruWaliId → GURU.id)
      ├─ Mahasiswa 2 (guruWaliId → GURU.id)
      ├─ Mahasiswa 3 (guruWaliId → GURU.id)
      └─ ...

MAHASISWA (role: MAHASISWA)
  ├─ guruWaliId → points to GURU
  └─ aspekPenilaian → AspekPeni String?  @db.Text
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@unique([mahasiswaId, tahunAjaran, semester])
}
```

**Penjelasan:**
- Menyimpan penilaian aspek kepribadian & keaktifan
- 10 aspek dengan nilai A/B/C/D
- Unique per mahasiswa, tahun ajaran, dan semester
- Catatan tambahan dari guru wali

---

## 🔄 Migration Steps

### Step 1: Generate Migration
```bash
npx prisma generate
npx prisma migrate dev --name add_guru_wali_aspek_penilaian
```

### Step 2: Verify Sche       NilaiAspek?
  kolaborasi          NilaiAspek?
  
  catatan       NilaiAspek?
  inisiatif    kPenilaian {
  id          String      @id @default(uuid())
  mahasiswaId String      @db.Uuid
  guruWaliId  String      @db.Uuid
  tahunAjaran String      // "2024/2025"
  semester    String      // "Ganjil", "Genap", "Dwi Wulan 1"
  
  // 10 Aspek Penilaian
  kemandirian         NilaiAspek?
  tanggungJawab       NilaiAspek?
  komunikasi          NilaiAspek?
  berpikirKritis      NilaiAspek?
  keberanian          NilaiAspek?
  kedisiplinan        NilaiAspek?
  adaptasi            NilaiAspek?
  pemecahanMasalah nilaianMahasiswa AspekPenilaian[] @relation("AspekMahasiswa")
  aspekPenilaianGuruWali  AspekPenilaian[] @relation("AspekGuruWali")
}
```

**Penjelasan:**
- `guruWaliId`: Foreign key ke User (guru wali)
- `guruWali`: Relasi ke guru wali (untuk mahasiswa)
- `mahasiswaPerwalian`: List mahasiswa perwalian (untuk guru)
- Aspek penilaian: Relasi ke tabel AspekPenilaian

### 3. **Model Baru: AspekPenilaian**
```prisma
model Aspe📋 Perubahan Database Schema

### 1. **Enum Baru: NilaiAspek**
```prisma
enum NilaiAspek {
  A
  B
  C
  D
}
```
Untuk nilai aspek kepribadian dan keaktifan.

### 2. **Update Model User**
```prisma
model User {
  // ... existing fields
  
  // NEW: Relasi Guru Wali
  guruWaliId  String?  @db.Uuid  // NULL jika bukan mahasiswa
  
  // NEW: Relasi
  guruWali               User?    @relation("GuruWaliMahasiswa")
  mahasiswaPerwalian     User[]   @relation("GuruWaliMahasiswa")
  
  // NEW: Aspek Penilaian
  aspekPe# Schema Update: Guru Wali & Aspek Penilaian

## 