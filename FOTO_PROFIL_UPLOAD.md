# Update: Foto Profil Upload

Fitur foto profil telah diupdate dari URL menjadi upload file langsung.

## Perubahan

### Sebelum:
- Input URL foto profil (text field)
- Foto disimpan sebagai URL string

### Sekarang:
- Upload file foto langsung (file input)
- Foto disimpan sebagai base64 di database
- Preview foto sebelum dan sesudah upload
- Validasi ukuran dan tipe file

## Spesifikasi

- **Format file**: JPG, PNG, GIF
- **Ukuran maksimal**: 2MB
- **Storage**: Base64 di database (kolom TEXT)
- **Preview**: Otomatis tampil setelah pilih file

## Lokasi Fitur

1. **Halaman Profile** (`/dashboard/profile`)
   - User bisa upload foto profil sendiri
   - Admin bisa edit field tambahan (jabatan, status kepegawaian)

2. **User Management** (`/dashboard/users`)
   - Admin klik tombol "Profile" pada user
   - Modal muncul dengan form lengkap termasuk upload foto

## Setup

### 1. Stop Development Server
Tekan `Ctrl+C` di terminal yang menjalankan `npm run dev`

### 2. Jalankan Script Update
```bash
scripts\update-foto-profil.bat
```

Script ini akan:
1. Stop semua proses Node.js
2. Hapus cache Prisma
3. Generate Prisma Client baru
4. Push schema ke database (mengubah fotoProfil menjadi TEXT)

### 3. Start Development Server
```bash
npm run dev
```

## Cara Menggunakan

### Upload Foto Profil:

1. **Di Halaman Profile:**
   - Login sebagai user (ADMIN/KARYAWAN)
   - Klik menu "Profile" di sidebar
   - Scroll ke bagian "Foto Profil"
   - Klik "Choose File" dan pilih foto
   - Preview akan muncul otomatis
   - Klik "Simpan Profile"

2. **Di User Management (Admin Only):**
   - Login sebagai ADMIN
   - Klik menu "User Management"
   - Klik tombol "Profile" pada user yang ingin diedit
   - Modal akan muncul
   - Scroll ke bagian "Foto Profil"
   - Klik "Choose File" dan pilih foto
   - Preview akan muncul otomatis
   - Klik "Simpan Profile"

## Validasi

### Ukuran File:
- Jika file > 2MB, akan muncul error: "Ukuran file maksimal 2MB"
- File tidak akan di-upload

### Tipe File:
- Hanya menerima file gambar (image/*)
- Jika bukan gambar, akan muncul error: "File harus berupa gambar"

## Technical Details

### Database Schema:
```prisma
model Profile {
  // ...
  fotoProfil String? @db.Text  // Changed from String to Text
  // ...
}
```

### File Processing:
1. User pilih file
2. JavaScript FileReader convert ke base64
3. Base64 string disimpan di state
4. Saat submit, base64 dikirim ke API
5. API simpan base64 ke database
6. Saat render, base64 langsung digunakan di `<img src="...">`

### Keuntungan Base64:
- ✅ Tidak perlu file storage eksternal
- ✅ Tidak perlu CDN atau S3
- ✅ Foto langsung tersimpan di database
- ✅ Mudah di-backup bersama database
- ✅ Tidak ada broken image link

### Kekurangan Base64:
- ⚠️ Database size lebih besar
- ⚠️ Query bisa lebih lambat jika banyak foto
- ⚠️ Maksimal 2MB per foto (untuk performa)

## Troubleshooting

### Error: "EPERM: operation not permitted"
- **Penyebab**: Development server masih berjalan
- **Solusi**: Stop server dengan Ctrl+C, tunggu beberapa detik, lalu jalankan script lagi

### Error: "Cannot read properties of undefined"
- **Penyebab**: Prisma Client belum di-generate ulang
- **Solusi**: Jalankan `npx prisma generate` setelah stop server

### Foto tidak muncul setelah upload
- **Penyebab**: Browser cache
- **Solusi**: Hard refresh (Ctrl+Shift+R) atau clear cache

### File terlalu besar
- **Solusi**: Compress foto terlebih dahulu menggunakan tools online seperti TinyPNG atau Compressor.io
- **Rekomendasi**: Resize foto ke maksimal 800x800px sebelum upload

## Best Practices

1. **Compress foto** sebelum upload untuk performa lebih baik
2. **Gunakan format JPG** untuk foto dengan banyak warna
3. **Gunakan format PNG** untuk logo atau gambar dengan transparansi
4. **Resize foto** ke ukuran yang wajar (tidak perlu 4K untuk foto profil)
5. **Test upload** dengan berbagai ukuran file untuk memastikan validasi bekerja

## Future Improvements (Optional)

Jika ingin upgrade di masa depan:
- [ ] Image compression otomatis di client-side
- [ ] Crop/resize tool sebelum upload
- [ ] Multiple image formats support
- [ ] Cloud storage integration (S3, Cloudinary)
- [ ] Image optimization API
