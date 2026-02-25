# API Deskripsi Capaian - Contoh Request

## 1. GET - Ambil Semua Deskripsi Capaian

### Request
```http
GET /api/deskripsi-capaian
Cookie: token=<jwt_token>
```

### Request dengan Filter Mata Kuliah
```http
GET /api/deskripsi-capaian?mataKuliahId=<uuid>
Cookie: token=<jwt_token>
```

### Request dengan Filter Siswa
```http
GET /api/deskripsi-capaian?siswaId=<uuid>
Cookie: token=<jwt_token>
```

### Response Success (200)
```json
[
  {
    "id": "uuid",
    "siswaId": "uuid",
    "mataKuliahId": "uuid",
    "guruId": "uuid",
    "deskripsi": "Siswa menunjukkan pemahaman yang baik...",
    "createdAt": "2024-02-25T10:00:00.000Z",
    "updatedAt": "2024-02-25T10:00:00.000Z",
    "siswa": {
      "email": "siswa@example.com",
      "profile": {
        "namaLengkap": "John Doe",
        "nip": "2024001"
      }
    },
    "guru": {
      "email": "guru@example.com",
      "profile": {
        "namaLengkap": "Jane Smith",
        "nip": "2020001"
      }
    },
    "mataKuliah": {
      "id": "uuid",
      "code": "MTK101",
      "nama": "Matematika Dasar",
      "sks": 3
    }
  }
]
```

## 2. POST - Buat Deskripsi Capaian Baru

### Request
```http
POST /api/deskripsi-capaian/create
Content-Type: application/json
Cookie: token=<jwt_token>

{
  "siswaId": "uuid-siswa",
  "mataKuliahId": "uuid-matakuliah",
  "deskripsi": "Siswa menunjukkan pemahaman yang sangat baik dalam mata kuliah ini. Aktif bertanya dan mengerjakan tugas dengan baik. Perlu meningkatkan kemampuan analisis pada soal-soal kompleks."
}
```

### Response Success (201)
```json
{
  "id": "uuid-baru",
  "siswaId": "uuid-siswa",
  "mataKuliahId": "uuid-matakuliah",
  "guruId": "uuid-guru-yang-login",
  "deskripsi": "Siswa menunjukkan pemahaman yang sangat baik...",
  "createdAt": "2024-02-25T10:00:00.000Z",
  "updatedAt": "2024-02-25T10:00:00.000Z",
  "siswa": { ... },
  "guru": { ... },
  "mataKuliah": { ... }
}
```

### Response Error - Duplikat (400)
```json
{
  "error": "Deskripsi capaian sudah ada untuk siswa dan mata kuliah ini"
}
```

### Response Error - Missing Fields (400)
```json
{
  "error": "Missing required fields"
}
```

## 3. POST - Bulk Create Deskripsi Capaian

### Request
```http
POST /api/deskripsi-capaian/bulk-create
Content-Type: application/json
Cookie: token=<jwt_token>

{
  "mataKuliahId": "uuid-matakuliah",
  "deskripsiList": [
    {
      "siswaId": "uuid-siswa-1",
      "deskripsi": "Siswa menunjukkan pemahaman yang sangat baik. Aktif dalam diskusi kelas."
    },
    {
      "siswaId": "uuid-siswa-2",
      "deskripsi": "Siswa memiliki kemampuan analisis yang baik. Perlu meningkatkan kehadiran."
    },
    {
      "siswaId": "uuid-siswa-3",
      "deskripsi": "Siswa konsisten dalam mengerjakan tugas. Menunjukkan peningkatan yang signifikan."
    }
  ]
}
```

### Response Success (201)
```json
{
  "message": "Bulk deskripsi capaian berhasil diproses",
  "results": {
    "created": 2,
    "updated": 1,
    "errors": []
  }
}
```

### Response Error - Missing Fields (400)
```json
{
  "error": "Missing required fields"
}
```

### Response Error - Invalid Entry (400)
```json
{
  "error": "Each entry must have siswaId and deskripsi"
}
```

## 4. PUT - Update Deskripsi Capaian

### Request
```http
PUT /api/deskripsi-capaian/update
Content-Type: application/json
Cookie: token=<jwt_token>

{
  "id": "uuid-deskripsi",
  "deskripsi": "Update: Siswa telah menunjukkan peningkatan yang signifikan dalam pemahaman materi. Kemampuan analisis sudah lebih baik."
}
```

### Response Success (200)
```json
{
  "id": "uuid-deskripsi",
  "siswaId": "uuid-siswa",
  "mataKuliahId": "uuid-matakuliah",
  "guruId": "uuid-guru",
  "deskripsi": "Update: Siswa telah menunjukkan peningkatan...",
  "createdAt": "2024-02-25T10:00:00.000Z",
  "updatedAt": "2024-02-25T11:30:00.000Z",
  "siswa": { ... },
  "guru": { ... },
  "mataKuliah": { ... }
}
```

### Response Error - Not Found (404)
```json
{
  "error": "Deskripsi capaian tidak ditemukan"
}
```

### Response Error - Forbidden (403)
```json
{
  "error": "Forbidden"
}
```

## 4. DELETE - Hapus Deskripsi Capaian

### Request
```http
DELETE /api/deskripsi-capaian/delete?id=<uuid-deskripsi>
Cookie: token=<jwt_token>
```

### Response Success (200)
```json
{
  "message": "Deskripsi capaian berhasil dihapus"
}
```

### Response Error - Not Found (404)
```json
{
  "error": "Deskripsi capaian tidak ditemukan"
}
```

### Response Error - Forbidden (403)
```json
{
  "error": "Forbidden"
}
```

## Authorization Rules

### KARYAWAN (Guru)
- Dapat membuat deskripsi untuk siswa yang diajar
- Hanya dapat melihat deskripsi yang dibuat olehnya sendiri
- Hanya dapat update/delete deskripsi miliknya sendiri

### ADMIN
- Dapat melihat semua deskripsi
- Dapat update/delete semua deskripsi
- Dapat membuat deskripsi untuk siswa mana pun

### MAHASISWA (Siswa)
- Hanya dapat melihat deskripsi capaian miliknya sendiri
- Tidak dapat create/update/delete

## Error Responses

### 401 Unauthorized
```json
{
  "error": "Unauthorized"
}
```

### 403 Forbidden
```json
{
  "error": "Forbidden"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```
