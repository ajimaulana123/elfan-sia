# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- Fitur Deskripsi Capaian Siswa untuk role KARYAWAN (Guru)
- CRUD operations untuk deskripsi capaian (Create via bulk, Read, Update, Delete)
- Komponen DeskripsiCapaianManagement untuk manajemen deskripsi capaian
- Komponen BulkDeskripsiInput untuk input deskripsi bersamaan (semua siswa sekaligus)
- Fitur template deskripsi untuk diterapkan ke semua siswa
- Tombol "Input Deskripsi Bersamaan" sebagai cara utama untuk input
- Form edit inline yang muncul saat klik Edit pada list
- Tab "Deskripsi Capaian" di halaman detail makul ajar
- Model DeskripsiCapaian di database dengan field:
  - siswaId: Foreign key ke User (siswa yang dinilai)
  - mataKuliahId: Foreign key ke MataKuliah
  - guruId: Foreign key ke User (guru yang mengisi)
  - deskripsi: Text field untuk isi deskripsi capaian
  - createdAt: Timestamp pembuatan
  - updatedAt: Timestamp update terakhir
- API endpoints: `/api/deskripsi-capaian/*` (GET, POST bulk-create, PUT update, DELETE)
- Unique constraint untuk kombinasi (siswaId, mataKuliahId, guruId)
- Guru dapat mengisi deskripsi capaian untuk setiap siswa yang diajar
- Form input bersamaan untuk semua siswa sekaligus dengan fitur template
- Bulk create/update otomatis: create jika belum ada, update jika sudah ada
- Form edit inline untuk update deskripsi individual
- List deskripsi dengan informasi siswa dan timestamp
- Validasi ownership: guru hanya bisa edit/hapus deskripsi miliknya sendiri
- Admin memiliki akses penuh untuk semua deskripsi
- Dokumentasi: FITUR_DESKRIPSI_CAPAIAN.md dan MIGRATION_INSTRUCTIONS.md
- Fitur perhitungan otomatis nilai rata-rata per mata kuliah
- Tampilan nilai rata-rata di halaman daftar Makul Ajar
- Tampilan nilai rata-rata di Stats Card halaman detail kelas
- Auto-update nilai rata-rata setelah input/edit/hapus nilai
- API endpoint mengembalikan nilai rata-rata untuk setiap mata kuliah
- Fitur perhitungan otomatis jumlah pertemuan berdasarkan data presensi
- Tampilan jumlah pertemuan di halaman daftar Makul Ajar
- Tampilan jumlah pertemuan di Stats Card halaman detail kelas
- Auto-update jumlah pertemuan setelah input/hapus presensi
- API endpoint mengembalikan jumlah pertemuan untuk setiap mata kuliah
- Dokumentasi: docs/JUMLAH_PERTEMUAN_GUIDE.md
- Fitur Manajemen Presensi untuk role KARYAWAN (Guru) di halaman detail kelas
- CRUD operations untuk presensi siswa (Create, Read, Update, Delete dengan soft delete)
- Komponen PresensiManagement untuk manajemen presensi
- Komponen BulkPresensiInput untuk input presensi bersamaan (semua siswa sekaligus)
- Tab "Presensi" di halaman detail makul ajar
- Model Presensi di database dengan field:
  - pertemuanKe: Nomor pertemuan (integer, minimal 1)
  - status: HADIR (hijau) | SAKIT (kuning) | IZIN (biru) | ALFA (merah)
  - keterangan: Optional
  - createdAt: Otomatis saat buat
  - updatedAt: Otomatis saat ada perubahan
  - deletedAt: Optional (soft delete)
- API endpoints: `/api/presensi/*` (GET, POST create, PUT update, DELETE)
- Filter presensi berdasarkan pertemuan
- Badge berwarna untuk status presensi
- Tombol "Semua [Status]" untuk mengisi status yang sama untuk semua siswa
- Validasi duplikat presensi (siswa tidak bisa memiliki 2 presensi di pertemuan yang sama)
- Dokumentasi: docs/PRESENSI_MANAGEMENT_GUIDE.md
- Fitur Input Nilai untuk role KARYAWAN (Guru) di halaman detail kelas
- CRUD operations untuk nilai siswa (Create, Read, Update, Delete dengan soft delete)
- Komponen NilaiManagement untuk manajemen nilai dengan modal form
- Komponen BulkNilaiInput untuk input nilai bersamaan (semua siswa sekaligus)
- Fitur "Isi Semua dengan Nilai Sama" untuk efisiensi input nilai
- Komponen SiswaWithNilai untuk menampilkan daftar siswa dengan ringkasan nilai
- Tab "Nilai" di halaman detail makul ajar
- Tab "Daftar Siswa" yang menampilkan siswa dengan nilai dan rata-rata
- Field nilai:
  - siswaId: Mengambil dari tabel siswa (semua mahasiswa di sistem)
  - jenisAsesmen: 3 pilihan (Formatif, Kompetensi, Portofolio)
  - nilai: Float (0-100, diisi oleh guru)
  - keterangan: Optional
  - createdAt: Otomatis saat buat
  - updatedAt: Otomatis saat ada perubahan
  - deletedAt: Optional (soft delete)
- Badge visual untuk jenis asesmen (F=Formatif, K=Kompetensi, P=Portofolio)
- Perhitungan rata-rata nilai otomatis per siswa
- Pre-selection siswa saat klik "Input Nilai" dari tab Daftar Siswa
- Modal form untuk input dan edit nilai
- Fitur input nilai bersamaan untuk semua siswa dalam satu mata kuliah
- Tombol "Isi Semua dengan Nilai Sama" untuk efisiensi input
- Validasi nilai (0-100) dan jenis asesmen
- Tabel daftar nilai dengan informasi lengkap siswa
- Dokumentasi lengkap: docs/NILAI_MANAGEMENT_GUIDE.md dengan flow penggunaan
- Management Ruang Kelas feature for ADMIN role
- CRUD operations for classroom data (Create, Read, Update, Delete)
- Soft delete functionality for ruang kelas
- API endpoints: `/api/ruang-kelas/*`
- Database model: RuangKelas with fields:
  - kodeRuangan (unique, required)
  - namaRuangan (required)
  - kapasitas (optional)
  - lokasi (optional)
  - status (required, default: true)
  - timestamps (createdAt, updatedAt, deletedAt)
- UI components for ruang kelas management
- Inline editing for ruang kelas data
- Documentation: RUANG_KELAS_SETUP.md
- User guide: docs/RUANG_KELAS_MANAGEMENT_GUIDE.md
- Setup script: scripts/setup-ruang-kelas.bat

### Changed
- Updated MakulAjarDetail component untuk include 2 tab baru: Daftar Siswa dan Nilai
- Tab "Daftar Siswa" sekarang menampilkan ringkasan nilai dan tombol input nilai per siswa
- Button "Input Nilai" di header membuka tab nilai dengan fitur CRUD lengkap
- Improved UX dengan auto-selection siswa saat input nilai dari tab Daftar Siswa
- Updated dashboard layout to include "Ruang Kelas" menu for ADMIN
- Removed "Makul Ajar" menu from ADMIN view (now only visible to KARYAWAN)

## [1.0.0] - 2024-02-23

### Added
- Initial release
- Authentication system (Login & Register)
- Role-based access control (ADMIN & USER)
- Protected dashboard routes
- Session management with JWT
- Supabase PostgreSQL integration
- Prisma ORM setup
- Tailwind CSS styling
- shadcn/ui components
- Middleware for route protection
- Comprehensive documentation (README, SETUP)

### Features
- Email/password authentication
- Secure password hashing with bcryptjs
- Session-based authentication with jose
- Auto-redirect to login for protected routes
- User role management
- Clean and minimal UI
- Responsive design
- TypeScript support

### Documentation
- README.md - Overview and quick start
- SETUP.md - Detailed setup guide
- CONTRIBUTING.md - Contribution guidelines
- LICENSE - MIT License
