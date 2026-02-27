# Panduan Update Database: KARYAWAN → GURU

## 🎯 Tujuan
Mengubah semua user dengan role `KARYAWAN` menjadi `GURU` di database.

## ⚠️ PENTING: Backup Database Dulu!

Sebelum melakukan update, backup database Anda:

```bash
# PostgreSQL
pg_dump -U your_username -d your_database > backup_before_update.sql

# Atau via Prisma Studio
npx prisma studio
# Export data manually
```

## 🚀 Cara 1: Menggunakan Script TypeScript (Recommended)

### Langkah 1: Install dependencies (jika belum)
```bash
npm install -D tsx
```

### Langkah 2: Generate Prisma Client
```bash
npx prisma generate
```

### Langkah 3: Jalankan script update
```bash
npx tsx scripts/update-role-to-guru.ts
```

Script ini akan:
- ✅ Menampilkan data sebelum update
- ✅ Update semua KARYAWAN → GURU
- ✅ Verifikasi hasil update
- ✅ Menampilkan list semua GURU

### Output yang diharapkan:
```
🚀 Starting role update: KARYAWAN → GURU
==================================================

📊 Step 1: Checking current data...

📋 Current role distribution:
  - ADMIN: 1 users
  - KARYAWAN: 12 users
  - MAHASISWA: 17 users

👥 Users with KARYAWAN role:
  1. junaedy.alfan@example.com - Ust. Junaedy Alfan
  2. atie.aflahah@example.com - Ustzh. Atie Aflahah
  ...

🔄 Step 2: Updating KARYAWAN → GURU...
✅ Updated 12 users

📊 Step 3: Verifying update...

📋 New role distribution:
  - ADMIN: 1 users
  - GURU: 12 users
  - MAHASISWA: 17 users

✅ SUCCESS! All KARYAWAN users have been updated to GURU
```

## 🚀 Cara 2: Menggunakan SQL Langsung

### Opsi A: Via Prisma Studio
```bash
npx prisma studio
```

1. Buka tabel `users`
2. Filter role = "KARYAWAN"
3. Edit satu per satu atau gunakan SQL query

### Opsi B: Via Database Client
Jalankan SQL file yang sudah disediakan:

```bash
# PostgreSQL
psql -U your_username -d your_database -f update-role-to-guru.sql

# Atau copy-paste SQL ini:
UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';
```

### Opsi C: Via pgAdmin / DBeaver / TablePlus
1. Buka database connection
2. Jalankan query:
```sql
UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';
```

## ✅ Verifikasi Update

### 1. Cek via Prisma Studio
```bash
npx prisma studio
```
- Buka tabel `users`
- Pastikan tidak ada role "KARYAWAN"
- Semua guru sekarang role "GURU"

### 2. Cek via SQL
```sql
-- Lihat distribusi role
SELECT role, COUNT(*) as total 
FROM users 
GROUP BY role;

-- Pastikan tidak ada KARYAWAN
SELECT * FROM users WHERE role = 'KARYAWAN';
-- Harusnya return 0 rows
```

### 3. Test Login
```bash
npm run dev
```

Login dengan akun guru:
- Email: `haqqi.alfath@example.com`
- Password: `123123`

Cek:
- ✅ Badge di navbar menampilkan "Guru" (bukan "KARYAWAN")
- ✅ Menu "Makul Ajar" muncul
- ✅ Menu "Profile" muncul
- ✅ Bisa akses semua fitur guru

## 📊 Expected Results

### Before Update:
```
ADMIN: 1 user
KARYAWAN: 12 users  ← Will be updated
MAHASISWA: 17 users
```

### After Update:
```
ADMIN: 1 user
GURU: 12 users      ← Updated from KARYAWAN
MAHASISWA: 17 users
```

## 🔄 Rollback (Jika Diperlukan)

Jika ada masalah, rollback dengan:

```sql
UPDATE users SET role = 'KARYAWAN' WHERE role = 'GURU';
```

Atau restore dari backup:
```bash
psql -U your_username -d your_database < backup_before_update.sql
```

## 🆘 Troubleshooting

### Error: "Invalid enum value"
**Penyebab**: Prisma client belum di-generate ulang

**Solusi**:
```bash
npx prisma generate
npx tsx scripts/update-role-to-guru.ts
```

### Error: "Cannot find module 'tsx'"
**Solusi**:
```bash
npm install -D tsx
```

### Update tidak berhasil
**Cek**:
1. Apakah ada user dengan role KARYAWAN?
   ```sql
   SELECT * FROM users WHERE role = 'KARYAWAN';
   ```
2. Apakah enum sudah diupdate di schema?
   ```bash
   npx prisma migrate dev
   ```

### Menu tidak muncul setelah update
**Solusi**:
1. Clear browser cache
2. Logout dan login ulang
3. Cek role di database sudah GURU
4. Restart dev server

## 📝 Checklist

- [ ] Backup database
- [ ] Generate Prisma client: `npx prisma generate`
- [ ] Run update script: `npx tsx scripts/update-role-to-guru.ts`
- [ ] Verify in Prisma Studio
- [ ] Test login as GURU
- [ ] Check menu visibility
- [ ] Test GURU features (Makul Ajar, Profile, etc)

## 📞 Files Created

1. `update-role-to-guru.sql` - SQL script
2. `scripts/update-role-to-guru.ts` - TypeScript script
3. `UPDATE_DATABASE_GUIDE.md` - This guide

## 🎉 Success Indicators

✅ No users with role "KARYAWAN" in database
✅ All guru users now have role "GURU"
✅ Badge displays "Guru" (not "KARYAWAN")
✅ Menu "Makul Ajar" visible for GURU
✅ All GURU features working correctly
