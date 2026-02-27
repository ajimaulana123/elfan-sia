└── route.ts
```

---

## ✅ Next Steps

1. Create all API route files
2. Test each endpoint
3. Create UI components
4. Integrate with frontend

**Ready to implement!** 🚀
ic mahasiswa
- `tahunAjaran` (optional): Filter by tahun ajaran

**Response**: Comprehensive report with nilai, presensi, aspek

---

## 📁 File Structure

```
app/api/
├── guru-wali/
│   ├── assign/
│   │   └── route.ts
│   ├── remove/
│   │   └── route.ts
│   ├── mahasiswa/
│   │   ├── route.ts
│   │   └── [id]/
│   │       └── route.ts
│   └── laporan/
│       └── route.ts
└── aspek-penilaian/
    ├── create/
    │   └── route.ts
    ├── update/
    │   └── route.ts
    ├── delete/
    │   └── route.ts
    andirian": "A",
  "catatan": "Updated"
}
```

**Implementation**: Similar to create, but use `prisma.aspekPenilaian.update()`

---

### 7. GET /api/aspek-penilaian
**Purpose**: Get aspek penilaian (filtered by role)

**Query Params**:
- `mahasiswaId` (optional): Filter by mahasiswa
- `tahunAjaran` (optional): Filter by tahun ajaran

**Response**: List of aspek penilaian

---

### 8. GET /api/guru-wali/laporan
**Purpose**: Generate laporan perwalian (Guru Wali)

**Query Params**:
- `mahasiswaId` (optional): Specif: 'Aspek penilaian untuk periode ini sudah ada' },
      { status: 400 }
    )
  }

  const aspek = await prisma.aspekPenilaian.create({
    data: {
      mahasiswaId,
      guruWaliId: session.userId,
      ...aspekData
    }
  })

  return NextResponse.json({
    success: true,
    message: 'Aspek penilaian berhasil disimpan',
    data: aspek
  }, { status: 201 })
}
```

---

### 6. PUT /api/aspek-penilaian/update
**Purpose**: Update aspek penilaian (Guru Wali)

**Request Body**:
```json
{
  "id": "uuid",
  "kemiswa.guruWaliId !== session.userId) {
    return NextResponse.json(
      { success: false, message: 'Mahasiswa bukan perwalian Anda' },
      { status: 403 }
    )
  }

  // Check if already exists
  const existing = await prisma.aspekPenilaian.findUnique({
    where: {
      mahasiswaId_tahunAjaran_semester: {
        mahasiswaId,
        tahunAjaran: aspekData.tahunAjaran,
        semester: aspekData.semester
      }
    }
  })

  if (existing) {
    return NextResponse.json(
      { success: false, messages: 401 })
  }

  const body = await request.json()
  const validatedData = AspekSchema.safeParse(body)

  if (!validatedData.success) {
    return NextResponse.json(
      { success: false, message: 'Data tidak valid', errors: validatedData.error.flatten() },
      { status: 400 }
    )
  }

  const { mahasiswaId, ...aspekData } = validatedData.data

  // Verify mahasiswa is under this guru wali
  const mahasiswa = await prisma.user.findUnique({
    where: { id: mahasiswaId }
  })

  if (!mahasiswa || mahasenum(['A', 'B', 'C', 'D']).optional(),
  adaptasi: z.enum(['A', 'B', 'C', 'D']).optional(),
  pemecahanMasalah: z.enum(['A', 'B', 'C', 'D']).optional(),
  inisiatif: z.enum(['A', 'B', 'C', 'D']).optional(),
  kolaborasi: z.enum(['A', 'B', 'C', 'D']).optional(),
  catatan: z.string().optional(),
})

export async function POST(request: Request) {
  const session = await verifySession()
  
  if (!session || session.role !== 'GURU') {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { statu ... }
}
```

**Implementation**:
```typescript
// File: app/api/aspek-penilaian/create/route.ts
const AspekSchema = z.object({
  mahasiswaId: z.string().uuid(),
  tahunAjaran: z.string(),
  semester: z.string(),
  kemandirian: z.enum(['A', 'B', 'C', 'D']).optional(),
  tanggungJawab: z.enum(['A', 'B', 'C', 'D']).optional(),
  komunikasi: z.enum(['A', 'B', 'C', 'D']).optional(),
  berpikirKritis: z.enum(['A', 'B', 'C', 'D']).optional(),
  keberanian: z.enum(['A', 'B', 'C', 'D']).optional(),
  kedisiplinan: z.ru Wali)

**Request Body**:
```json
{
  "mahasiswaId": "uuid",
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
  "catatan": "Mahasiswa sangat aktif"
}
```

**Response Success (201)**:
```json
{
  "success": true,
  "message": "Aspek penilaian berhasil disimpan",
  "data": { "id": "uuid",     where: { deletedAt: null },
        include: { mataKuliah: true }
      },
      presensiSiswa: {
        where: { deletedAt: null },
        include: { mataKuliah: true }
      }
    }
  })

  if (!mahasiswa || mahasiswa.guruWaliId !== session.userId) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  }

  return NextResponse.json({ success: true, mahasiswa })
}
```

---

### 5. POST /api/aspek-penilaian/create
**Purpose**: Input aspek penilaian mahasiswa (GuPromise<{ id: string }> }
) {
  const session = await verifySession()
  
  if (!session || session.role !== 'GURU') {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params

  const mahasiswa = await prisma.user.findUnique({
    where: { id },
    include: {
      profile: true,
      guruWali: {
        include: { profile: true }
      },
      aspekPenilaianMahasiswa: {
        orderBy: { createdAt: 'desc' }
      },
      nilaiSiswa: {
   Response Success (200)**:
```json
{
  "success": true,
  "mahasiswa": {
    "id": "uuid",
    "email": "abdullah.revo@example.com",
    "profile": { "namaLengkap": "Abdullah Revo" },
    "guruWali": {
      "id": "uuid",
      "profile": { "namaLengkap": "Ust. Haqqi Alfath" }
    },
    "aspekPenilaian": [],
    "nilai": [],
    "presensi": []
  }
}
```

**Implementation**:
```typescript
// File: app/api/guru-wali/mahasiswa/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: true,
      aspekPenilaianMahasiswa: {
        orderBy: { createdAt: 'desc' },
        take: 1
      },
      nilaiSiswa: {
        where: { deletedAt: null }
      },
      presensiSiswa: {
        where: { deletedAt: null }
      }
    },
    orderBy: {
      profile: { namaLengkap: 'asc' }
    }
  })

  return NextResponse.json({
    success: true,
    mahasiswa,
    total: mahasiswa.length
  })
}
```

---

### 4. GET /api/guru-wali/mahasiswa/[id]
**Purpose**: Get detail mahasiswa perwalian (Guru Wali)

**dirian": "A"
        }
      ]
    }
  ],
  "total": 15
}
```

**Implementation**:
```typescript
// File: app/api/guru-wali/mahasiswa/route.ts
export async function GET() {
  const session = await verifySession()
  
  if (!session || session.role !== 'GURU') {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  }

  const mahasiswa = await prisma.user.findMany({
    where: {
      guruWaliId: session.userId,
      role: 'MAHASISWA'
    },
    include: {
      profile: 
      },
      "aspekPenilaian": [
        {
          "tahunAjaran": "2024/2025",
          "semester": "Ganjil",
          "keman       "nip": "25.15.00214",
        "namaLengkap": "Abdullah Revo Al-Haris"
  const { mahasiswaId } = await request.json()

  await prisma.user.update({
    where: { id: mahasiswaId },
    data: { guruWaliId: null }
  })

  return NextResponse.json({ success: true, message: 'Guru wali berhasil dihapus' })
}
```

---

### 3. GET /api/guru-wali/mahasiswa
**Purpose**: Get list mahasiswa perwalian (Guru Wali)

**Query Params**: None

**Response Success (200)**:
```json
{
  "success": true,
  "mahasiswa": [
    {
      "id": "uuid",
      "email": "abdullah.revo@example.com",
      "profile": {li (Admin only)

**Request Body**:
```json
{
  "mahasiswaId": "uuid"
}
```

**Response Success (200)**:
```json
{
  "success": true,
  "message": "Guru wali untuk Abdullah Revo berhasil dihapus"
}
```

**Implementation**:
```typescript
// File: app/api/guru-wali/remove/route.ts
export async function POST(request: Request) {
  const session = await verifySession()
  
  if (!session || session.role !== 'ADMIN') {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  }

 r.update({
      where: { id: mahasiswaId },
      data: { guruWaliId }
    })

    return NextResponse.json({
      success: true,
      message: `${mahasiswa.profile?.namaLengkap} berhasil ditugaskan ke ${guru.profile?.namaLengkap}`,
    })
  } catch (error) {
    console.error('Assign error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
```

---

### 2. POST /api/guru-wali/remove
**Purpose**: Remove mahasiswa dari guru wawa.role !== 'MAHASISWA') {
      return NextResponse.json(
        { success: false, message: 'Mahasiswa tidak ditemukan' },
        { status: 404 }
      )
    }

    // Verify guru
    const guru = await prisma.user.findUnique({
      where: { id: guruWaliId },
      include: { profile: true }
    })

    if (!guru || guru.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Guru tidak ditemukan' },
        { status: 404 }
      )
    }

    // Assign
    await prisma.use }
      )
    }

    const body = await request.json()
    const validatedData = AssignSchema.safeParse(body)

    if (!validatedData.success) {
      return NextResponse.json(
        { success: false, message: 'Data tidak valid' },
        { status: 400 }
      )
    }

    const { mahasiswaId, guruWaliId } = validatedData.data

    // Verify mahasiswa
    const mahasiswa = await prisma.user.findUnique({
      where: { id: mahasiswaId },
      include: { profile: true }
    })

    if (!mahasiswa || mahasis/route.ts
import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'

const AssignSchema = z.object({
  mahasiswaId: z.string().uuid(),
  guruWaliId: z.string().uuid(),
})

export async function POST(request: Request) {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 dirinya

---

## 📡 API Endpoints

### 1. POST /api/guru-wali/assign
**Purpose**: Assign mahasiswa ke guru wali (Admin only)

**Request Body**:
```json
{
  "mahasiswaId": "uuid",
  "guruWaliId": "uuid"
}
```

**Response Success (200)**:
```json
{
  "success": true,
  "message": "Abdullah Revo berhasil ditugaskan ke Ust. Haqqi Alfath"
}
```

**Response Error (404)**:
```json
{
  "success": false,
  "message": "Mahasiswa tidak ditemukan"
}
```

**Implementation**:
```typescript
// File: app/api/guru-wali/assignign/Remove mahasiswa ke guru wali (Admin)
- List mahasiswa perwalian (Guru Wali)
- CRUD Aspek Penilaian (Guru Wali)
- Laporan perwalian (Guru Wali)

---

## 🔐 Authorization

### Admin:
- ✅ Assign mahasiswa ke guru wali
- ✅ Remove mahasiswa dari guru wali
- ✅ View all perwalian data

### Guru Wali:
- ✅ View mahasiswa perwaliannya
- ✅ Input/update aspek penilaian mahasiswanya
- ✅ View nilai & kehadiran mahasiswanya
- ✅ Generate laporan mahasiswanya

### Mahasiswa:
- ✅ View guru walinya
- ✅ View aspek penilaian# API Specification: Guru Wali

## 📋 Overview

API untuk mengelola fitur Guru Wali (Pembimbing Akademik):
- Ass