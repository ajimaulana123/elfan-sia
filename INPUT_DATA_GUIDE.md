# Panduan Memasukkan Data Nilai, Deskripsi Capaian, dan Catatan Guru

## Langkah-Langkah Memasukkan Data

### Persiapan:
1. Login sebagai guru yang mengajar ketiga mata kuliah tersebut
2. Pastikan Anda adalah wali kelas untuk memasukkan catatan guru
3. Siapkan data dari file `DATA_INPUT_SCRIPT.md`

### Proses Memasukkan Data:

#### 1. Memasukkan Nilai (Formatif, Kompetensi, Portofolio)

**Via Dashboard:**
1. Navigasi ke halaman Nilai (jika ada)
2. Pilih Mata Kuliah: "Desain Kreatif Digital"
3. Pilih Dwi Wulan: "Dwi Wulan 1"
4. Untuk setiap siswa, masukkan:
   - Jenis Asesmen: "FORMATIF" → Nilai: 70
   - Jenis Asesmen: "KOMPETENSI" → Nilai: [sesuai tabel]
   - Jenis Asesmen: "PORTOFOLIO" → Nilai: [sesuai tabel]

**Via API (cURL):**
```bash
curl -X POST http://localhost:3000/api/nilai/create \
  -H "Content-Type: application/json" \
  -H "Cookie: session=YOUR_SESSION_COOKIE" \
  -d '{
    "siswaId": "SISWA_ID",
    "mataKuliahId": "MATA_KULIAH_ID",
    "jenisAsesmen": "KOMPETENSI",
    "nilai": 75,
    "keterangan": "Catatan opsional"
  }'
```

#### 2. Memasukkan Deskripsi Capaian

**Via Dashboard:**
1. Navigasi ke halaman Deskripsi Capaian
2. Pilih Mata Kuliah: "Desain Kreatif Digital"
3. Pilih Siswa
4. Masukkan Deskripsi Kompetensi dari tabel

**Via API (cURL):**
```bash
curl -X POST http://localhost:3000/api/deskripsi-capaian/create \
  -H "Content-Type: application/json" \
  -H "Cookie: session=YOUR_SESSION_COOKIE" \
  -d '{
    "siswaId": "SISWA_ID",
    "mataKuliahId": "MATA_KULIAH_ID",
    "deskripsi": "Dari segi kompetensi, mahasiswa sudah cukup baik..."
  }'
```

#### 3. Memasukkan Catatan Guru (Catatan Wali)

**Via Dashboard:**
1. Navigasi ke halaman Catatan Mahasiswa (Perwalian)
2. Pilih Siswa
3. Tambah Catatan dengan:
   - Kategori: "AKADEMIK" atau "PERILAKU"
   - Judul: "Catatan Mata Kuliah [Nama Mata Kuliah]"
   - Isi: [Catatan Guru dari tabel]
   - Semester: "Dwi Wulan 1"

**Via API (cURL):**
```bash
curl -X POST http://localhost:3000/api/catatan-wali/create \
  -H "Content-Type: application/json" \
  -H "Cookie: session=YOUR_SESSION_COOKIE" \
  -d '{
    "siswaId": "SISWA_ID",
    "kategori": "AKADEMIK",
    "judul": "Catatan Desain Kreatif Digital",
    "isi": "Saya menyarankan kamu untuk memperkaya pengalaman belajar...",
    "isPublic": true,
    "tahunAjaran": "2025",
    "semester": "Dwi Wulan 1"
  }'
```

## Urutan Rekomendasi:

1. **Pertama**: Masukkan semua Nilai (Formatif, Kompetensi, Portofolio) untuk ketiga mata kuliah
2. **Kedua**: Masukkan Deskripsi Capaian untuk ketiga mata kuliah
3. **Ketiga**: Masukkan Catatan Guru untuk ketiga mata kuliah

## Tips:

- Gunakan Excel atau Google Sheets untuk memudahkan copy-paste data
- Pastikan ID siswa dan mata kuliah sudah benar sebelum memasukkan data
- Simpan response dari API untuk verifikasi data yang berhasil dimasukkan
- Jika ada error, periksa format data dan pastikan semua field wajib terisi

## Validasi Data:

Setelah memasukkan data, verifikasi dengan:
1. Cek halaman Nilai untuk memastikan nilai sudah tersimpan
2. Cek halaman Deskripsi Capaian untuk memastikan deskripsi sudah tersimpan
3. Cek halaman Catatan Mahasiswa untuk memastikan catatan sudah tersimpan

## Catatan Penting:

- Semua nilai harus antara 0-100
- Deskripsi Kompetensi dan Catatan Guru harus diisi dengan teks yang sesuai
- Pastikan siswa yang diinputkan adalah siswa yang berada di bawah perwalian Anda
- Dwi Wulan yang digunakan adalah "Dwi Wulan 1" (periode pertama)
