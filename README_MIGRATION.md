# Quick Start: Role Migration KARYAWAN → GURU

## 🎯 Apa yang Sudah Dilakukan?

Semua kode sudah diupdate dari role `KARYAWAN` menjadi `GURU`:
- ✅ 33 files updated (API routes, pages, components, tests)
- ✅ Prisma schema updated
- ✅ Seed data updated
- ✅ Migration scripts ready

## 🚀 Cara Menjalankan Migration

### Opsi 1: Otomatis (Recommended)

**Windows:**
```bash
migrate-role.bat
```

**Linux/Mac:**
```bash
chmod +x migrate-role.sh
./migrate-role.sh
```

### Opsi 2: Manual

```bash
# 1. Generate Prisma Client
npx prisma generate

# 2. Create Migration
npx prisma migrate dev --name change_karyawan_to_guru

# 3. Update existing data (pilih salah satu):

# Option A: Via SQL
# Jalankan di database Anda:
# UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';

# Option B: Via Prisma Studio
npx prisma studio
# Lalu update manual role KARYAWAN → GURU

# 4. Verify
npx prisma studio
# Pastikan tidak ada role KARYAWAN lagi

# 5. Test
npm run dev
```

## 📝 Verifikasi Setelah Migration

1. **Cek Database**
   ```bash
   npx prisma studio
   ```
   - Buka tabel `users`
   - Pastikan tidak ada role `KARYAWAN`
   - Semua guru sekarang role `GURU`

2. **Test Login**
   - Login dengan akun guru (email dari seed data)
   - Password: `123123`
   - Cek menu "Makul Ajar" muncul
   - Cek menu "Profile" muncul

3. **Test Functionality**
   - Buka Makul Ajar → pilih kelas
   - Test input nilai
   - Test input presensi
   - Test input deskripsi capaian

## 📚 File Penting

- `MIGRATION_GUIDE.md` - Panduan lengkap migration
- `ROLE_MIGRATION_SUMMARY.md` - Summary semua perubahan
- `prisma/migrations/update_role_karyawan_to_guru.sql` - SQL script

## ⚠️ Catatan Penting

1. **Backup Database** sebelum migration
2. **Data existing** perlu diupdate manual (step 3)
3. **Test credentials** akan berubah:
   - Sebelum: `karyawan@test.com`
   - Sesudah: `guru@test.com`

## 🔄 Rollback (Jika Diperlukan)

```sql
UPDATE users SET role = 'KARYAWAN' WHERE role = 'GURU';
```

Lalu revert code changes:
```bash
git revert HEAD
```

## ✅ Checklist

- [ ] Backup database
- [ ] Run migration script
- [ ] Update existing data
- [ ] Verify in Prisma Studio
- [ ] Test login as GURU
- [ ] Test all GURU features
- [ ] Update documentation (optional)

## 🆘 Troubleshooting

**Error: "Invalid enum value"**
- Pastikan Prisma client sudah di-generate ulang
- Run: `npx prisma generate`

**Menu tidak muncul**
- Cek role di database sudah `GURU`
- Clear browser cache
- Logout dan login ulang

**Data tidak terupdate**
- Pastikan SQL update sudah dijalankan
- Cek di Prisma Studio

## 📞 Need Help?

Lihat file dokumentasi lengkap:
- `MIGRATION_GUIDE.md` - Step by step guide
- `ROLE_MIGRATION_SUMMARY.md` - List semua perubahan
