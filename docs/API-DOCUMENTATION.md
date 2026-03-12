# 📚 API DOCUMENTATION

**Generated:** 2026-03-09T02:26:58.810Z  
**Total Endpoints:** 66

---

## 📋 Table of Contents

1. [/api/auth/check](#apiauthcheck)
2. [/api/auth/verify-token](#apiauthverify-token)
3. [/api/catatan-wali/create](#apicatatan-walicreate)
4. [/api/catatan-wali/delete](#apicatatan-walidelete)
5. [/api/catatan-wali](#apicatatan-wali)
6. [/api/catatan-wali/update](#apicatatan-waliupdate)
7. [/api/deskripsi-capaian/bulk-create](#apideskripsi-capaianbulk-create)
8. [/api/deskripsi-capaian/create](#apideskripsi-capaiancreate)
9. [/api/deskripsi-capaian/delete](#apideskripsi-capaiandelete)
10. [/api/deskripsi-capaian](#apideskripsi-capaian)
11. [/api/deskripsi-capaian/update](#apideskripsi-capaianupdate)
12. [/api/laporan/statistik-penilaian](#apilaporanstatistik-penilaian)
13. [/api/makul-ajar](#apimakul-ajar)
14. [/api/makul-ajar/[id]](#apimakul-ajarid)
15. [/api/manajemen-perwalian/assign-siswa](#apimanajemen-perwalianassign-siswa)
16. [/api/manajemen-perwalian/guru](#apimanajemen-perwalianguru)
17. [/api/manajemen-perwalian/remove-siswa](#apimanajemen-perwalianremove-siswa)
18. [/api/manajemen-perwalian/siswa](#apimanajemen-perwaliansiswa)
19. [/api/manajemen-perwalian/toggle-wali](#apimanajemen-perwaliantoggle-wali)
20. [/api/matakuliah/create](#apimatakuliahcreate)
21. [/api/matakuliah/delete](#apimatakuliahdelete)
22. [/api/matakuliah](#apimatakuliah)
23. [/api/matakuliah/update](#apimatakuliahupdate)
24. [/api/nilai/create](#apinilaicreate)
25. [/api/nilai/delete](#apinilaidelete)
26. [/api/nilai](#apinilai)
27. [/api/nilai/update](#apinilaiupdate)
28. [/api/parent/attendance](#apiparentattendance)
29. [/api/parent/auth](#apiparentauth)
30. [/api/parent/grades](#apiparentgrades)
31. [/api/parent/student](#apiparentstudent)
32. [/api/penilaian-dosen-wali/create](#apipenilaian-dosen-walicreate)
33. [/api/penilaian-dosen-wali](#apipenilaian-dosen-wali)
34. [/api/perwalian/dashboard](#apiperwaliandashboard)
35. [/api/perwalian/siswa](#apiperwaliansiswa)
36. [/api/perwalian/siswa/[id]/catatan](#apiperwaliansiswaidcatatan)
37. [/api/perwalian/siswa/[id]/complete](#apiperwaliansiswaidcomplete)
38. [/api/perwalian/siswa/[id]/nilai](#apiperwaliansiswaidnilai)
39. [/api/perwalian/siswa/[id]/overview](#apiperwaliansiswaidoverview)
40. [/api/perwalian/siswa/[id]/presensi](#apiperwaliansiswaidpresensi)
41. [/api/perwalian/summary](#apiperwaliansummary)
42. [/api/presensi/create](#apipresensicreate)
43. [/api/presensi/delete](#apipresensidelete)
44. [/api/presensi](#apipresensi)
45. [/api/presensi/update](#apipresensiupdate)
46. [/api/prodi/create](#apiprodicreate)
47. [/api/prodi/delete](#apiprodidelete)
48. [/api/prodi](#apiprodi)
49. [/api/prodi/update](#apiprodiupdate)
50. [/api/profile](#apiprofile)
51. [/api/profile/update](#apiprofileupdate)
52. [/api/ruang-kelas/create](#apiruang-kelascreate)
53. [/api/ruang-kelas/delete](#apiruang-kelasdelete)
54. [/api/ruang-kelas](#apiruang-kelas)
55. [/api/ruang-kelas/update](#apiruang-kelasupdate)
56. [/api/tahun-ajaran/active](#apitahun-ajaranactive)
57. [/api/tahun-ajaran/create](#apitahun-ajarancreate)
58. [/api/tahun-ajaran/delete](#apitahun-ajarandelete)
59. [/api/tahun-ajaran](#apitahun-ajaran)
60. [/api/tahun-ajaran/update](#apitahun-ajaranupdate)
61. [/api/users/create](#apiuserscreate)
62. [/api/users/delete](#apiusersdelete)
63. [/api/users/mahasiswa](#apiusersmahasiswa)
64. [/api/users/profile/update](#apiusersprofileupdate)
65. [/api/users/update](#apiusersupdate)
66. [/api/users/[userId]/profile](#apiusersuserIdprofile)

---

## /api/auth/check

**Methods:** `GET`

### GET /api/auth/check

**Description:** Retrieve check data

**Request:**
```http
GET /api/auth/check
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/auth/verify-token

**Methods:** `POST`

### POST /api/auth/verify-token

**Description:** Create new verify-token

**Request:**
```http
POST /api/auth/verify-token
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/catatan-wali/create

**Methods:** `POST`

### POST /api/catatan-wali/create

**Description:** Create new create

**Request:**
```http
POST /api/catatan-wali/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/catatan-wali/delete

**Methods:** `POST`

### POST /api/catatan-wali/delete

**Description:** Create new delete

**Request:**
```http
POST /api/catatan-wali/delete
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/catatan-wali

**Methods:** `GET`

### GET /api/catatan-wali

**Description:** Retrieve catatan-wali data

**Request:**
```http
GET /api/catatan-wali
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/catatan-wali/update

**Methods:** `POST`

### POST /api/catatan-wali/update

**Description:** Create new update

**Request:**
```http
POST /api/catatan-wali/update
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/deskripsi-capaian/bulk-create

**Methods:** `POST`

### POST /api/deskripsi-capaian/bulk-create

**Description:** Create new bulk-create

**Request:**
```http
POST /api/deskripsi-capaian/bulk-create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/deskripsi-capaian/create

**Methods:** `POST`

### POST /api/deskripsi-capaian/create

**Description:** Create new create

**Request:**
```http
POST /api/deskripsi-capaian/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/deskripsi-capaian/delete

**Methods:** `DELETE`

**Query Parameters:**
- `id` - (string)

### DELETE /api/deskripsi-capaian/delete

**Description:** Delete delete

**Request:**
```http
DELETE /api/deskripsi-capaian/delete?id=123
```

**Response:**
```json
{
  "success": true,
  "message": "Deleted successfully"
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/deskripsi-capaian

**Methods:** `GET`

**Query Parameters:**
- `mataKuliahId` - (string)
- `siswaId` - (string)

### GET /api/deskripsi-capaian

**Description:** Retrieve deskripsi-capaian data

**Request:**
```http
GET /api/deskripsi-capaian
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/deskripsi-capaian/update

**Methods:** `PUT`

### PUT /api/deskripsi-capaian/update

**Description:** Update existing update

**Request:**
```http
PUT /api/deskripsi-capaian/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/laporan/statistik-penilaian

**Methods:** `GET`

**Query Parameters:**
- `tahunAjaran` - (string)
- `semester` - (string)

### GET /api/laporan/statistik-penilaian

**Description:** Retrieve statistik-penilaian data

**Request:**
```http
GET /api/laporan/statistik-penilaian
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/makul-ajar

**Methods:** `GET`

### GET /api/makul-ajar

**Description:** Retrieve makul-ajar data

**Request:**
```http
GET /api/makul-ajar
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/makul-ajar/[id]

**Methods:** `GET`

### GET /api/makul-ajar/[id]

**Description:** Retrieve [id] data

**Request:**
```http
GET /api/makul-ajar/[id]
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/manajemen-perwalian/assign-siswa

**Methods:** `POST`

### POST /api/manajemen-perwalian/assign-siswa

**Description:** Create new assign-siswa

**Request:**
```http
POST /api/manajemen-perwalian/assign-siswa
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/manajemen-perwalian/guru

**Methods:** `GET`

### GET /api/manajemen-perwalian/guru

**Description:** Retrieve guru data

**Request:**
```http
GET /api/manajemen-perwalian/guru
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/manajemen-perwalian/remove-siswa

**Methods:** `POST`

### POST /api/manajemen-perwalian/remove-siswa

**Description:** Create new remove-siswa

**Request:**
```http
POST /api/manajemen-perwalian/remove-siswa
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/manajemen-perwalian/siswa

**Methods:** `GET`

### GET /api/manajemen-perwalian/siswa

**Description:** Retrieve siswa data

**Request:**
```http
GET /api/manajemen-perwalian/siswa
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/manajemen-perwalian/toggle-wali

**Methods:** `POST`

### POST /api/manajemen-perwalian/toggle-wali

**Description:** Create new toggle-wali

**Request:**
```http
POST /api/manajemen-perwalian/toggle-wali
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/matakuliah/create

**Methods:** `POST`

### POST /api/matakuliah/create

**Description:** Create new create

**Request:**
```http
POST /api/matakuliah/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/matakuliah/delete

**Methods:** `DELETE`

### DELETE /api/matakuliah/delete

**Description:** Delete delete

**Request:**
```http
DELETE /api/matakuliah/delete?id=123
```

**Response:**
```json
{
  "success": true,
  "message": "Deleted successfully"
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/matakuliah

**Methods:** `GET`

### GET /api/matakuliah

**Description:** Retrieve matakuliah data

**Request:**
```http
GET /api/matakuliah
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/matakuliah/update

**Methods:** `PUT`

### PUT /api/matakuliah/update

**Description:** Update existing update

**Request:**
```http
PUT /api/matakuliah/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/nilai/create

**Methods:** `POST`

### POST /api/nilai/create

**Description:** Create new create

**Request:**
```http
POST /api/nilai/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/nilai/delete

**Methods:** `DELETE`

**Query Parameters:**
- `id` - (string)

### DELETE /api/nilai/delete

**Description:** Delete delete

**Request:**
```http
DELETE /api/nilai/delete?id=123
```

**Response:**
```json
{
  "success": true,
  "message": "Deleted successfully"
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/nilai

**Methods:** `GET`

**Query Parameters:**
- `mataKuliahId` - (string)

### GET /api/nilai

**Description:** Retrieve nilai data

**Request:**
```http
GET /api/nilai
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/nilai/update

**Methods:** `PUT`

### PUT /api/nilai/update

**Description:** Update existing update

**Request:**
```http
PUT /api/nilai/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/parent/attendance

**Methods:** `GET`

**Query Parameters:**
- `nim` - (string)
- `token` - (string)
- `dwiWulanId` - (string)

### GET /api/parent/attendance

**Description:** Retrieve attendance data

**Request:**
```http
GET /api/parent/attendance
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/parent/auth

**Methods:** `POST`

### POST /api/parent/auth

**Description:** Create new auth

**Request:**
```http
POST /api/parent/auth
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/parent/grades

**Methods:** `GET`

**Query Parameters:**
- `nim` - (string)
- `token` - (string)
- `dwiWulanId` - (string)

### GET /api/parent/grades

**Description:** Retrieve grades data

**Request:**
```http
GET /api/parent/grades
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/parent/student

**Methods:** `GET`

**Query Parameters:**
- `nim` - (string)
- `token` - (string)

### GET /api/parent/student

**Description:** Retrieve student data

**Request:**
```http
GET /api/parent/student
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/penilaian-dosen-wali/create

**Methods:** `POST`

### POST /api/penilaian-dosen-wali/create

**Description:** Create new create

**Request:**
```http
POST /api/penilaian-dosen-wali/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/penilaian-dosen-wali

**Methods:** `GET`

**Query Parameters:**
- `siswaId` - (string)
- `tahunAjaran` - (string)
- `semester` - (string)

### GET /api/penilaian-dosen-wali

**Description:** Retrieve penilaian-dosen-wali data

**Request:**
```http
GET /api/penilaian-dosen-wali
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/perwalian/dashboard

**Methods:** `GET`

### GET /api/perwalian/dashboard

**Description:** Retrieve dashboard data

**Request:**
```http
GET /api/perwalian/dashboard
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/perwalian/siswa

**Methods:** `GET`

### GET /api/perwalian/siswa

**Description:** Retrieve siswa data

**Request:**
```http
GET /api/perwalian/siswa
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/perwalian/siswa/[id]/catatan

**Methods:** `GET`

### GET /api/perwalian/siswa/[id]/catatan

**Description:** Retrieve catatan data

**Request:**
```http
GET /api/perwalian/siswa/[id]/catatan
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/perwalian/siswa/[id]/complete

**Methods:** `GET`

### GET /api/perwalian/siswa/[id]/complete

**Description:** Retrieve complete data

**Request:**
```http
GET /api/perwalian/siswa/[id]/complete
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/perwalian/siswa/[id]/nilai

**Methods:** `GET`

### GET /api/perwalian/siswa/[id]/nilai

**Description:** Retrieve nilai data

**Request:**
```http
GET /api/perwalian/siswa/[id]/nilai
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/perwalian/siswa/[id]/overview

**Methods:** `GET`

### GET /api/perwalian/siswa/[id]/overview

**Description:** Retrieve overview data

**Request:**
```http
GET /api/perwalian/siswa/[id]/overview
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/perwalian/siswa/[id]/presensi

**Methods:** `GET`

### GET /api/perwalian/siswa/[id]/presensi

**Description:** Retrieve presensi data

**Request:**
```http
GET /api/perwalian/siswa/[id]/presensi
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/perwalian/summary

**Methods:** `GET`

### GET /api/perwalian/summary

**Description:** Retrieve summary data

**Request:**
```http
GET /api/perwalian/summary
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/presensi/create

**Methods:** `POST`

### POST /api/presensi/create

**Description:** Create new create

**Request:**
```http
POST /api/presensi/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/presensi/delete

**Methods:** `DELETE`

**Query Parameters:**
- `id` - (string)

### DELETE /api/presensi/delete

**Description:** Delete delete

**Request:**
```http
DELETE /api/presensi/delete?id=123
```

**Response:**
```json
{
  "success": true,
  "message": "Deleted successfully"
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/presensi

**Methods:** `GET`

**Query Parameters:**
- `mataKuliahId` - (string)
- `tanggal` - (string)

### GET /api/presensi

**Description:** Retrieve presensi data

**Request:**
```http
GET /api/presensi
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/presensi/update

**Methods:** `PUT`

### PUT /api/presensi/update

**Description:** Update existing update

**Request:**
```http
PUT /api/presensi/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/prodi/create

**Methods:** `POST`

### POST /api/prodi/create

**Description:** Create new create

**Request:**
```http
POST /api/prodi/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/prodi/delete

**Methods:** `DELETE`

### DELETE /api/prodi/delete

**Description:** Delete delete

**Request:**
```http
DELETE /api/prodi/delete?id=123
```

**Response:**
```json
{
  "success": true,
  "message": "Deleted successfully"
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/prodi

**Methods:** `GET`

**Query Parameters:**
- `includeDeleted` - (string)

### GET /api/prodi

**Description:** Retrieve prodi data

**Request:**
```http
GET /api/prodi
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/prodi/update

**Methods:** `PUT`

### PUT /api/prodi/update

**Description:** Update existing update

**Request:**
```http
PUT /api/prodi/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/profile

**Methods:** `GET`

### GET /api/profile

**Description:** Retrieve profile data

**Request:**
```http
GET /api/profile
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/profile/update

**Methods:** `PUT`

### PUT /api/profile/update

**Description:** Update existing update

**Request:**
```http
PUT /api/profile/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/ruang-kelas/create

**Methods:** `POST`

### POST /api/ruang-kelas/create

**Description:** Create new create

**Request:**
```http
POST /api/ruang-kelas/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/ruang-kelas/delete

**Methods:** `DELETE`

**Query Parameters:**
- `id` - (string)

### DELETE /api/ruang-kelas/delete

**Description:** Delete delete

**Request:**
```http
DELETE /api/ruang-kelas/delete?id=123
```

**Response:**
```json
{
  "success": true,
  "message": "Deleted successfully"
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/ruang-kelas

**Methods:** `GET`

### GET /api/ruang-kelas

**Description:** Retrieve ruang-kelas data

**Request:**
```http
GET /api/ruang-kelas
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/ruang-kelas/update

**Methods:** `PUT`

### PUT /api/ruang-kelas/update

**Description:** Update existing update

**Request:**
```http
PUT /api/ruang-kelas/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/tahun-ajaran/active

**Methods:** `GET`

### GET /api/tahun-ajaran/active

**Description:** Retrieve active data

**Request:**
```http
GET /api/tahun-ajaran/active
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/tahun-ajaran/create

**Methods:** `POST`

### POST /api/tahun-ajaran/create

**Description:** Create new create

**Request:**
```http
POST /api/tahun-ajaran/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/tahun-ajaran/delete

**Methods:** `DELETE`

### DELETE /api/tahun-ajaran/delete

**Description:** Delete delete

**Request:**
```http
DELETE /api/tahun-ajaran/delete?id=123
```

**Response:**
```json
{
  "success": true,
  "message": "Deleted successfully"
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/tahun-ajaran

**Methods:** `GET`

### GET /api/tahun-ajaran

**Description:** Retrieve tahun-ajaran data

**Request:**
```http
GET /api/tahun-ajaran
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/tahun-ajaran/update

**Methods:** `PUT`

### PUT /api/tahun-ajaran/update

**Description:** Update existing update

**Request:**
```http
PUT /api/tahun-ajaran/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/users/create

**Methods:** `POST`

### POST /api/users/create

**Description:** Create new create

**Request:**
```http
POST /api/users/create
Content-Type: application/json

{
  // Request body
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/users/delete

**Methods:** `DELETE`

### DELETE /api/users/delete

**Description:** Delete delete

**Request:**
```http
DELETE /api/users/delete?id=123
```

**Response:**
```json
{
  "success": true,
  "message": "Deleted successfully"
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/users/mahasiswa

**Methods:** `GET`

### GET /api/users/mahasiswa

**Description:** Retrieve mahasiswa data

**Request:**
```http
GET /api/users/mahasiswa
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/users/profile/update

**Methods:** `PUT`

### PUT /api/users/profile/update

**Description:** Update existing update

**Request:**
```http
PUT /api/users/profile/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/users/update

**Methods:** `PUT`

### PUT /api/users/update

**Description:** Update existing update

**Request:**
```http
PUT /api/users/update
Content-Type: application/json

{
  "id": "123",
  // Update fields
}
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## /api/users/[userId]/profile

**Methods:** `GET`

### GET /api/users/[userId]/profile

**Description:** Retrieve profile data

**Request:**
```http
GET /api/users/[userId]/profile
```

**Response:**
```json
{
  "success": true,
  "data": []
}
```

**Authentication:** Required (Session-based)

**Permissions:** Based on user role

---

## ❌ Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

## 🔐 Authentication

All API endpoints require authentication using session-based cookies.

**Login:**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "role": "ADMIN"
}
```

