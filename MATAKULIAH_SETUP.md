# Setup Mata Kuliah Feature

Fitur Management Mata Kuliah telah berhasil ditambahkan! 

## ⚠️ PENTING: Langkah Setup

### Jika Development Server Sedang Berjalan:

**STOP development server terlebih dahulu** (tekan Ctrl+C di terminal yang menjalankan `npm run dev`)

### Cara 1: Menggunakan Script Otomatis (RECOMMENDED)

Jalankan script ini di terminal:

```bash
scripts\fix-matakuliah.bat
```

Script ini akan:
1. Stop semua proses Node.js
2. Hapus cache Prisma
3. Generate Prisma Client baru
4. Push schema ke database

### Cara 2: Manual

Jika script tidak bekerja, ikuti langkah manual ini:

1. **Stop development server** (Ctrl+C)

2. **Hapus cache Prisma:**
```bash
rmdir /s /q node_modules\.prisma
rmdir /s /q node_modules\@prisma\client
```

3. **Generate Prisma Client:**
```bash
npx prisma generate
```

4. **Push schema ke database:**
```bash
npx prisma db push
```

5. **Start development server lagi:**
```bash
npm run dev
```

## Troubleshooting

### Error: "EPERM: operation not permitted"
- **Penyebab:** Development server masih berjalan
- **Solusi:** Stop server dengan Ctrl+C, tunggu beberapa detik, lalu jalankan perintah lagi

### Error: "Cannot read properties of undefined (reading 'findMany')"
- **Penyebab:** Prisma Client belum di-generate ulang
- **Solusi:** Jalankan `npx prisma generate` setelah stop server

### Error: "Module not found"
- **Penyebab:** Cache tidak terhapus dengan benar
- **Solusi:** Hapus folder `node_modules\.prisma` dan jalankan `npx prisma generate`

## Yang Sudah Dibuat:

### 1. Database Schema
- Model `MataKuliah` di `prisma/schema.prisma` dengan field:
  - `code` (varchar, optional, unique)
  - `nama` (varchar, required)
  - `sks` (int, optional)
  - `blokKe` (varchar, optional)
  - `status` (boolean, required, default: true)
  - `createdAt` (timestamp, auto)
  - `updatedAt` (timestamp, auto)
  - `deletedAt` (timestamp, optional, soft delete)

### 2. API Routes
- `GET /api/matakuliah` - List semua mata kuliah
- `POST /api/matakuliah/create` - Tambah mata kuliah baru
- `PUT /api/matakuliah/update` - Update mata kuliah
- `DELETE /api/matakuliah/delete` - Soft delete mata kuliah

### 3. UI Pages
- `/dashboard/matakuliah` - Halaman management mata kuliah (Admin only)
- Form untuk create mata kuliah
- List dengan fitur edit dan delete
- Auto-refresh setelah create/update/delete
- Error dan success messages

### 4. Menu Navigation
- Menu "Mata Kuliah" ditambahkan di sidebar dashboard (Admin only)

## Test Fitur:
1. Login sebagai Admin
2. Klik menu "Mata Kuliah" di sidebar
3. Tambah mata kuliah baru
4. Edit dan hapus mata kuliah

## Fitur:
✅ CRUD lengkap (Create, Read, Update, Delete)
✅ Soft delete (data tidak benar-benar dihapus)
✅ Validasi input
✅ Auto-refresh list setelah operasi
✅ Error handling yang baik
✅ Success/error messages
✅ Hanya Admin yang bisa akses
✅ Responsive UI

## Catatan:
- Semua field kecuali `nama` dan `status` bersifat optional
- Kode mata kuliah harus unique jika diisi
- Status default adalah Active
- Delete menggunakan soft delete (set deletedAt)
