# Quick Guide: Update Database KARYAWAN → GURU

## 🚀 Cara Tercepat (Recommended)

### Windows:
```bash
update-database.bat
```
Double-click file `update-database.bat` atau jalankan dari command prompt.

### Linux/Mac:
```bash
chmod +x update-database.sh
./update-database.sh
```

## 📋 Atau Manual:

```bash
# 1. Generate Prisma Client
npx prisma generate

# 2. Run update script
npx tsx scripts/update-role-to-guru.ts

# 3. Verify
npx prisma studio
```

## ✅ Verifikasi

Setelah update, cek:

1. **Prisma Studio**
   ```bash
   npx prisma studio
   ```
   - Buka tabel `users`
   - Pastikan tidak ada role "KARYAWAN"
   - Semua guru sekarang "GURU"

2. **Test Login**
   ```bash
   npm run dev
   ```
   - Login: `haqqi.alfath@example.com` / `123123`
   - Cek badge menampilkan "Guru"
   - Cek menu "Makul Ajar" muncul

## 📁 Files

- `update-database.bat` - Windows script
- `update-database.sh` - Linux/Mac script
- `scripts/update-role-to-guru.ts` - Update script
- `update-role-to-guru.sql` - SQL script
- `UPDATE_DATABASE_GUIDE.md` - Detailed guide

## ⚠️ PENTING

**Backup database sebelum update!**

```bash
# PostgreSQL
pg_dump -U username -d database > backup.sql
```

## 🔄 Rollback

Jika ada masalah:

```sql
UPDATE users SET role = 'KARYAWAN' WHERE role = 'GURU';
```

## 🆘 Troubleshooting

**Error: "Cannot find module 'tsx'"**
```bash
npm install -D tsx
```

**Error: "Invalid enum value"**
```bash
npx prisma generate
```

**Menu tidak muncul**
- Clear browser cache
- Logout dan login ulang
- Restart dev server

## 📞 Need Help?

Lihat panduan lengkap: `UPDATE_DATABASE_GUIDE.md`
