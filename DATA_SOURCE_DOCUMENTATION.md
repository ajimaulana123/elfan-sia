# Data Source Documentation - Angkatan Management

## Overview
Data untuk **Students**, **Semester**, dan **Dwi Wulan** di halaman Angkatan Management diambil dari database PostgreSQL melalui API endpoint dan ditampilkan menggunakan Prisma ORM.

---

## 1. DATA STUDENTS (Jumlah Mahasiswa)

### Sumber Data
- **Database Table**: `profile_mahasiswa`
- **Field**: `angkatanId` (Foreign Key ke `angkatan`)
- **Relasi**: Setiap mahasiswa memiliki `angkatanId` yang menghubungkan mereka ke angkatan tertentu

### Cara Pengambilan Data
```typescript
// File: app/api/angkatan/route.ts
const angkatanList = await prisma.angkatan.findMany({
  include: {
    _count: {
      select: {
        profile_mahasiswa: true,  // ← Menghitung jumlah mahasiswa
      },
    },
  },
});
```

### Struktur Data di Database
```prisma
model profile_mahasiswa {
  id              String
  userId          String
  nik             String?
  namaLengkap     String?
  nim             String?
  prodiId         String?
  semester        Int?
  statusMahasiswa StatusMahasiswa?
  angkatanId      String?          // ← Foreign Key ke angkatan
  angkatan        angkatan?        @relation(fields: [angkatanId])
  // ... fields lainnya
}
```

### Tampilan di UI
```
Students: 1  (dari _count.profile_mahasiswa)
```

---

## 2. DATA SEMESTER

### Sumber Data
- **Database Table**: `semester_angkatan`
- **Field**: `angkatanId` (Foreign Key ke `angkatan`)
- **Relasi**: Setiap angkatan dapat memiliki multiple semesters

### Cara Pengambilan Data
```typescript
// File: app/api/angkatan/route.ts
const angkatanList = await prisma.angkatan.findMany({
  include: {
    semester_angkatan: {  // ← Include semua semester untuk angkatan ini
      include: {
        dwi_wulan: {
          orderBy: { dwiWulanKe: 'asc' },
        },
      },
    },
  },
});
```

### Struktur Data di Database
```prisma
model semester_angkatan {
  id                   String
  angkatanId           String              // ← Foreign Key ke angkatan
  semesterKe           Int                 // Semester ke-1, ke-2, dst
  nama                 String              // Nama semester
  tanggalMulai         DateTime
  tanggalSelesai       DateTime
  status               StatusSemester      // BELUM_MULAI, AKTIF, SELESAI
  dwi_wulan            dwi_wulan[]         // Relasi ke dwi_wulan
  angkatan             angkatan            @relation(fields: [angkatanId])
}
```

### Tampilan di UI
```
Semesters: 1  (dari angkatan.semester_angkatan.length)
```

---

## 3. DATA DWI WULAN (Dua Wulan / Dua Bulan)

### Sumber Data
- **Database Table**: `dwi_wulan`
- **Field**: `semesterAngkatanId` (Foreign Key ke `semester_angkatan`)
- **Relasi**: Setiap semester dibagi menjadi multiple dwi wulan periods

### Cara Pengambilan Data
```typescript
// File: app/dashboard/angkatan/AngkatanList.tsx
const allDwiWulan = angkatan.semester_angkatan.flatMap(s => s.dwi_wulan);
// ↑ Mengumpulkan semua dwi_wulan dari semua semester dalam angkatan

const dwiWulanStatus = getDwiWulanStatus(allDwiWulan);
// ↑ Menghitung status: SELESAI, AKTIF, BELUM_MULAI
```

### Struktur Data di Database
```prisma
model dwi_wulan {
  id                 String
  semesterAngkatanId String              // ← Foreign Key ke semester_angkatan
  dwiWulanKe         Int                 // Dwi Wulan ke-1, ke-2, dst
  nama               String              // Nama dwi wulan
  tanggalMulai       DateTime
  tanggalSelesai     DateTime
  status             StatusDwiWulan      // BELUM_MULAI, AKTIF, SELESAI
  semester_angkatan  semester_angkatan   @relation(fields: [semesterAngkatanId])
  nilai              nilai[]             // Relasi ke nilai
  presensi           presensi[]          // Relasi ke presensi
}
```

### Tampilan di UI
```
Dwi Wulan: 3  (dari allDwiWulan.length)

Dwi Wulan Status:
  ✓ 2 Completed   (status = SELESAI)
  ● 1 Active      (status = AKTIF)
  ○ 0 Upcoming    (status = BELUM_MULAI)
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    ANGKATAN (Cohort)                        │
│  - tahun: 2025                                              │
│  - angkatanKe: 15                                           │
│  - kode: ANG-2025-15                                        │
└─────────────────────────────────────────────────────────────┘
                            │
                ┌───────────┼───────────┐
                │           │           │
                ▼           ▼           ▼
        ┌──────────────┐ ┌──────────────┐
        │  SEMESTER 1  │ │  SEMESTER 2  │
        │  (Ganjil)    │ │  (Genap)     │
        └──────────────┘ └──────────────┘
                │               │
        ┌───────┼───────┐   ┌───┴────┐
        │       │       │   │        │
        ▼       ▼       ▼   ▼        ▼
    ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐
    │ DW1 │ │ DW2 │ │ DW3 │ │ DW4 │
    └─────┘ └─────┘ └─────┘ └─────┘

DW = Dwi Wulan (2-month period)
```

---

## Database Relationships

### 1. Angkatan → Semester Angkatan (1:Many)
```
1 Angkatan dapat memiliki banyak Semester
Contoh: Angkatan 2025 Batch 15 memiliki Semester 1, 2, 3, 4, 5, 6, 7, 8
```

### 2. Semester Angkatan → Dwi Wulan (1:Many)
```
1 Semester dapat dibagi menjadi banyak Dwi Wulan
Contoh: Semester 1 dibagi menjadi Dwi Wulan 1, 2, 3
```

### 3. Angkatan → Profile Mahasiswa (1:Many)
```
1 Angkatan dapat memiliki banyak Mahasiswa
Contoh: Angkatan 2025 Batch 15 memiliki 1 mahasiswa (dalam contoh)
```

---

## API Endpoint

### GET /api/angkatan
**Purpose**: Mengambil semua data angkatan beserta semester dan dwi wulan

**Response Structure**:
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "tahun": 2025,
      "angkatanKe": 15,
      "kode": "ANG-2025-15",
      "nama": "Angkatan 2025 Batch 15",
      "tanggalMulai": "2025-09-30",
      "tanggalSelesai": "2026-03-30",
      "status": "AKTIF",
      "semester_angkatan": [
        {
          "id": "uuid",
          "semesterKe": 1,
          "nama": "Semester 1",
          "status": "AKTIF",
          "dwi_wulan": [
            {
              "id": "uuid",
              "dwiWulanKe": 1,
              "nama": "Dwi Wulan 1",
              "status": "SELESAI"
            },
            {
              "id": "uuid",
              "dwiWulanKe": 2,
              "nama": "Dwi Wulan 2",
              "status": "AKTIF"
            }
          ]
        }
      ],
      "_count": {
        "profile_mahasiswa": 1
      }
    }
  ]
}
```

---

## File References

### Frontend Files
- **Page**: `app/dashboard/angkatan/page.tsx`
- **List Component**: `app/dashboard/angkatan/AngkatanList.tsx`
- **Form Component**: `app/dashboard/angkatan/AngkatanForm.tsx`

### Backend Files
- **API Route**: `app/api/angkatan/route.ts`
- **Database Schema**: `prisma/schema.prisma`

### Database Models
- `angkatan` - Cohort/Batch
- `semester_angkatan` - Semester within a cohort
- `dwi_wulan` - 2-month period within a semester
- `profile_mahasiswa` - Student profile linked to angkatan

---

## Summary

| Data | Source | Count Method | Display |
|------|--------|--------------|---------|
| **Students** | `profile_mahasiswa` table | `_count.profile_mahasiswa` | "Students: 1" |
| **Semesters** | `semester_angkatan` table | `semester_angkatan.length` | "Semesters: 1" |
| **Dwi Wulan** | `dwi_wulan` table | `flatMap(s => s.dwi_wulan).length` | "Dwi Wulan: 3" |

Semua data diambil dalam satu query API dengan menggunakan Prisma `include` untuk eager loading relasi, sehingga efisien dan tidak memerlukan multiple queries.
