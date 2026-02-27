# Fix: Update Database Error

## ❌ Error yang Terjadi

```
Value 'KARYAWAN' not found in enum 'Role'
```

**Penyebab**: Prisma schema sudah diupdate ke `GURU`, tapi database masih punya data `KARYAWAN`. Prisma client tidak mengenali `KARYAWAN` lagi.

## ✅ Solusi: Gunakan Script Baru

Script baru menggunakan raw SQL untuk bypass validasi Prisma enum.

### Cara 1: Auto Script (Updated)

**Windows:**
```bash
update-database.bat
```

**Linux/Mac:**
```bash
./update-database.sh
```

Script sudah diupdate untuk menggunakan `update-role-direct.ts`

### Cara 2: Manual Command

```bash
npx tsx scripts/update-role-direct.ts
```

### Cara 3: SQL Langsung (Paling Cepat)

Buka Prisma Studio dan jalankan SQL:

```bash
npx prisma studio
```

Atau gunakan database client dan jalankan:

```sql
UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';
```

## 🚀 Recommended: SQL Langsung via Prisma Studio

Ini cara paling mudah dan aman:

### Step 1: Buka Prisma Studio
```bash
npx prisma studio
```

### Step 2: Buka Query Tab
- Klik tab "Query" di bagian atas
- Atau klik icon SQL di sidebar

### Step 3: Jalankan Query
```sql
-- Cek data sebelum update
SELECT role, COUNT(*) as total 
FROM users 
GROUP BY role;

-- Update KARYAWAN ke GURU
UPDATE users 
SET role = 'GURU' 
WHERE role = 'KARYAWAN';

-- Verifikasi hasil
SELECT role, COUNT(*) as total 
FROM users 
GROUP BY role;
```

### Step 4: Verifikasi
- Buka tabel `users`
- Filter role = 'GURU'
- Pastikan semua guru sudah terupdate

## 📊 Expected Results

### Query 1 (Before):
```
role       | total
-----------|------
ADMIN      | 1
KARYAWAN   | 12
MAHASISWA  | 17
```

### Query 2 (Update):
```
UPDATE 12
```

### Query 3 (After):
```
role       | total
-----------|------
ADMIN      | 1
GURU       | 12
MAHASISWA  | 17
```

## ✅ Verifikasi Setelah Update

### 1. Cek di Prisma Studio
```bash
npx prisma studio
```
- Buka tabel `users`
- Pastikan tidak ada role "KARYAWAN"
- Semua guru sekarang "GURU"

### 2. Test Login
```bash
npm run dev
```

Login dengan:
- Email: `haqqi.alfath@example.com`
- Password: `123123`

Cek:
- ✅ Badge menampilkan "Guru" (bukan "KARYAWAN")
- ✅ Menu "Makul Ajar" muncul
- ✅ Menu "Profile" muncul

## 🔄 Alternative: Manual Update via Prisma Studio UI

Jika tidak mau pakai SQL:

1. Buka Prisma Studio: `npx prisma studio`
2. Klik tabel `users`
3. Filter: `role` = `KARYAWAN`
4. Untuk setiap user:
   - Klik row
   - Edit field `role` dari `KARYAWAN` ke `GURU`
   - Save
5. Repeat untuk semua 12 users

**Note**: Ini lebih lama tapi lebih aman jika Anda tidak familiar dengan SQL.

## 🆘 Troubleshooting

### Error: "Cannot connect to database"
**Solusi**: Cek `.env` file, pastikan `DATABASE_URL` benar

### Error: "Permission denied"
**Solusi**: Pastikan user database punya permission UPDATE

### Update berhasil tapi UI masih KARYAWAN
**Solusi**:
1. Clear browser cache
2. Logout dan login ulang
3. Restart dev server: `npm run dev`

## 📝 Summary

**Masalah**: Prisma enum validation error
**Solusi**: Gunakan raw SQL atau Prisma Studio
**Recommended**: SQL via Prisma Studio (paling mudah)

**Command:**
```bash
npx prisma studio
# Lalu jalankan SQL:
# UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';
```

**Verifikasi:**
```bash
npm run dev
# Login dan cek badge "Guru"
```

Done! 🎉
