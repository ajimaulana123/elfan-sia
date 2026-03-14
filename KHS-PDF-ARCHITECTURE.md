# KHS PDF Export - Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     PARENT PORTAL (Frontend)                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │         Transkrip Page (page.tsx)                        │   │
│  │  - Displays course grades                               │   │
│  │  - Shows student summary                                │   │
│  │  - Renders KHSPDFExport component                       │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ↓                                       │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │    KHSPDFExport Component (KHSPDFExport.tsx)            │   │
│  │  - Export button in header                              │   │
│  │  - Handles user click                                   │   │
│  │  - Manages loading/error states                         │   │
│  │  - Calls API endpoint                                   │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ↓                                       │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │    PDF Generation (pdf-export.ts)                       │   │
│  │  - Formats student data                                 │   │
│  │  - Creates 3-page PDF layout                            │   │
│  │  - Applies professional styling                         │   │
│  │  - Generates downloadable file                          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                    HTTP Request (GET)
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND API (Next.js)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │    API Route: /api/parent/khs-data (route.ts)           │   │
│  │  - Validates parent access token                        │   │
│  │  - Queries database for student data                    │   │
│  │  - Logs access for audit trail                          │   │
│  │  - Returns JSON response                                │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ↓                                       │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │    Prisma ORM (Database Queries)                        │   │
│  │  - Query users table                                    │   │
│  │  - Query nilai (grades)                                 │   │
│  │  - Query presensi (attendance)                          │   │
│  │  - Query catatan_wali (teacher notes)                   │   │
│  │  - Query penilaian_dosen_wali (assessments)             │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ↓                                       │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │    Supabase PostgreSQL Database                         │   │
│  │  - users table                                          │   │
│  │  - profile_mahasiswa table                              │   │
│  │  - nilai table                                          │   │
│  │  - presensi table                                       │   │
│  │  - catatan_wali table                                   │   │
│  │  - penilaian_dosen_wali table                           │   │
│  │  - parent_access table                                  │   │
│  │  - parent_access_logs table                             │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Sequence

```
1. Parent Login
   └─ Session stored in sessionStorage
      ├─ parent_nim
      └─ parent_token

2. Navigate to Transkrip Page
   └─ Fetch /api/parent/transcript
      └─ Display course grades

3. Click "Export ke PDF" Button
   └─ KHSPDFExport component triggered

4. Fetch KHS Data
   └─ GET /api/parent/khs-data?nim=XXX&token=YYY
      ├─ Validate parent access
      ├─ Query student profile
      ├─ Query grades (nilai)
      ├─ Query attendance (presensi)
      ├─ Query teacher notes (catatan_wali)
      ├─ Query assessments (penilaian_dosen_wali)
      └─ Return JSON response

5. Generate PDF
   └─ Process data with jsPDF
      ├─ Create Page 1 (Competency)
      ├─ Create Page 2 (Character & Attendance)
      ├─ Create Page 3 (Signatures)
      └─ Generate downloadable file

6. Download PDF
   └─ Browser downloads file
      └─ Filename: KHS_[NIM]_[timestamp].pdf
```

## Component Interaction

```
┌─────────────────────────────────────────────────────────────┐
│                  Transkrip Page                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ State:                                               │  │
│  │ - grades: GradeData[]                                │  │
│  │ - courseGrades: CourseGrade[]                        │  │
│  │ - studentName: string                                │  │
│  │ - studentNIM: string                                 │  │
│  └──────────────────────────────────────────────────────┘  │
│                        ↓                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Passes Props to KHSPDFExport:                        │  │
│  │ - studentName                                        │  │
│  │ - studentNIM                                         │  │
│  │ - courseGrades                                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                        ↓                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ KHSPDFExport Component                               │  │
│  │ ┌──────────────────────────────────────────────────┐ │  │
│  │ │ State:                                           │ │  │
│  │ │ - isGenerating: boolean                          │ │  │
│  │ │ - error: string | null                           │ │  │
│  │ └──────────────────────────────────────────────────┘ │  │
│  │ ┌──────────────────────────────────────────────────┐ │  │
│  │ │ On Button Click:                                 │ │  │
│  │ │ 1. Get credentials from sessionStorage           │ │  │
│  │ │ 2. Fetch /api/parent/khs-data                    │ │  │
│  │ │ 3. Process response data                         │ │  │
│  │ │ 4. Call generateKHSPDF()                         │ │  │
│  │ │ 5. Download PDF file                             │ │  │
│  │ └──────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                        ↓                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ PDF Export Utility (pdf-export.ts)                  │  │
│  │ ┌──────────────────────────────────────────────────┐ │  │
│  │ │ generateKHSPDF(                                  │ │  │
│  │ │   studentInfo,                                   │ │  │
│  │ │   courses,                                       │ │  │
│  │ │   aspekPenilaian,                                │ │  │
│  │ │   keaktifan,                                     │ │  │
│  │ │   aspekAdab,                                     │ │  │
│  │ │   catatanGuru                                    │ │  │
│  │ │ )                                                │ │  │
│  │ └──────────────────────────────────────────────────┘ │  │
│  │ ┌──────────────────────────────────────────────────┐ │  │
│  │ │ Returns: jsPDF document object                   │ │  │
│  │ │ - 3 pages with professional styling              │ │  │
│  │ │ - All data formatted and positioned              │ │  │
│  │ │ - Ready for download                             │ │  │
│  │ └──────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Database Schema (Relevant Tables)

```
users
├─ id (PK)
├─ email
├─ role (MAHASISWA, GURU, etc.)
└─ profile_mahasiswa (FK)

profile_mahasiswa
├─ id (PK)
├─ userId (FK)
├─ nim
├─ namaLengkap
├─ tempatLahir
├─ tanggalLahir
└─ ...

nilai
├─ id (PK)
├─ siswaId (FK)
├─ mataKuliahId (FK)
├─ guruId (FK)
├─ nilai
├─ jenisAsesmen
└─ dwiWulanId (FK)

presensi
├─ id (PK)
├─ siswaId (FK)
├─ tanggal
├─ status (HADIR, SAKIT, IZIN, TANPA_KETERANGAN)
└─ ...

catatan_wali
├─ id (PK)
├─ siswaId (FK)
├─ guruId (FK)
├─ catatan
└─ ...

penilaian_dosen_wali
├─ id (PK)
├─ siswaId (FK)
├─ aspek
├─ nilai
├─ deskripsi
└─ ...

parent_access
├─ id (PK)
├─ siswa_id (FK)
├─ access_token
├─ is_active
├─ expires_at
└─ ...

parent_access_logs
├─ id (PK)
├─ parent_access_id (FK)
├─ action
├─ ip_address
└─ user_agent
```

## API Response Structure

```json
{
  "success": true,
  "data": {
    "student": {
      "nim": "25.15.00214",
      "namaLengkap": "Student Name",
      "tempatLahir": "City",
      "tanggalLahir": "2005-08-15"
    },
    "grades": [
      {
        "nilai": 85,
        "jenisAsesmen": "FORMATIF",
        "mata_kuliah": {
          "nama": "Desain Kreatif Digital 1",
          "code": "DKD-101",
          "sks": 3
        },
        "dwi_wulan": {
          "dwiWulanKe": 1,
          "nama": "Dwi Wulan 1"
        }
      }
    ],
    "catatanGuru": "Teacher notes...",
    "presensi": [
      {
        "status": "HADIR",
        "tanggal": "2025-10-01"
      }
    ],
    "penilaianDosenWali": [
      {
        "aspek": "Adab Kepada Allah",
        "nilai": "A",
        "deskripsi": "Description..."
      }
    ]
  }
}
```

## Security Flow

```
1. Parent Login
   └─ Credentials validated
      └─ Access token generated
         └─ Stored in sessionStorage

2. Request PDF Export
   └─ Send NIM + Token to API
      └─ API validates token
         ├─ Check token exists
         ├─ Check token not expired
         ├─ Check token matches NIM
         └─ If valid: proceed
            └─ If invalid: return 401

3. Fetch Student Data
   └─ Query database with validated siswaId
      └─ Only return data for that student
         └─ Log access for audit trail

4. Generate PDF
   └─ Use validated data
      └─ No sensitive data in URLs
         └─ No data leakage

5. Download
   └─ Browser downloads file
      └─ File contains only authorized data
```

## Performance Optimization

```
Frontend (Client-side)
├─ PDF generation: < 2 seconds
├─ No server processing
├─ Parallel data fetching
└─ Efficient memory usage

Backend (Server-side)
├─ Single API call
├─ Optimized database queries
├─ Indexed lookups
└─ Minimal processing

Network
├─ Single HTTP request
├─ JSON response (compact)
├─ PDF download (direct)
└─ No polling or retries
```

## Error Handling Flow

```
User Action
    ↓
Try Block
    ├─ Fetch credentials
    ├─ Call API
    ├─ Process data
    ├─ Generate PDF
    └─ Download file
    ↓
Catch Block
    ├─ Log error
    ├─ Set error state
    ├─ Display error message
    └─ Allow retry
    ↓
Finally Block
    └─ Clear loading state
```

This architecture ensures security, performance, and reliability while providing a seamless user experience.
