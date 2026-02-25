# Troubleshooting: Management Ruang Kelas

## Common Issues & Solutions

### 1. Menu "Ruang Kelas" Tidak Muncul

**Symptoms:**
- Login berhasil tapi menu tidak terlihat di sidebar

**Possible Causes:**
- User bukan ADMIN
- Cache browser

**Solutions:**
```bash
# 1. Verify user role in database
npx prisma studio
# Check users table → role column

# 2. Clear browser cache
Ctrl + Shift + Delete (Chrome/Edge)
Cmd + Shift + Delete (Mac)

# 3. Hard refresh
Ctrl + F5 (Windows)
Cmd + Shift + R (Mac)

# 4. Logout and login again
```

### 2. Error: "Unauthorized" saat Akses API

**Symptoms:**
- API returns 401 Unauthorized

**Possible Causes:**
- Session expired
- User bukan ADMIN
- Cookie tidak terkirim

**Solutions:**
```bash
# 1. Check session
# Open browser DevTools → Application → Cookies
# Look for session cookie

# 2. Logout and login again

# 3. Check middleware.ts
# Ensure /api/ruang-kelas/* is protected

# 4. Verify role in session
console.log(session.role) // Should be 'ADMIN'
```

### 3. Error: "Kode ruangan sudah digunakan"

**Symptoms:**
- Cannot create/update ruang kelas

**Possible Causes:**
- Kode ruangan duplicate
- Soft deleted record with same kode

**Solutions:**
```bash
# 1. Check existing records
npx prisma studio
# Open ruang_kelas table
# Check kodeRuangan column

# 2. Use different kode

# 3. If soft deleted, permanently delete or restore:
# In Prisma Studio, delete the soft deleted record
# Or set deletedAt to null to restore
```

### 4. Database Not Synced

**Symptoms:**
- Error: "Table ruang_kelas does not exist"
- Prisma errors

**Solutions:**
```bash
# 1. Generate Prisma Client
npx prisma generate

# 2. Push schema to database
npx prisma db push

# 3. Or run setup script
scripts\setup-ruang-kelas.bat

# 4. Verify in database
npx prisma studio
# Check if ruang_kelas table exists
```

### 5. Form Tidak Muncul setelah Klik "Tambah"

**Symptoms:**
- Button tidak respond
- Form tidak terbuka

**Possible Causes:**
- JavaScript error
- React state issue

**Solutions:**
```bash
# 1. Check browser console
F12 → Console tab
# Look for errors

# 2. Hard refresh
Ctrl + F5

# 3. Check component state
# In CreateRuangKelasForm.tsx
console.log('isOpen:', isOpen)

# 4. Restart dev server
npm run dev
```

### 6. Data Tidak Muncul di Tabel

**Symptoms:**
- Tabel kosong padahal ada data

**Possible Causes:**
- All records soft deleted
- API error
- Fetch error

**Solutions:**
```bash
# 1. Check database
npx prisma studio
# Open ruang_kelas table
# Check if deletedAt is null

# 2. Check browser console
F12 → Console tab
# Look for fetch errors

# 3. Check network tab
F12 → Network tab
# Check /api/ruang-kelas response

# 4. Check API route
# In route.ts, add console.log
console.log('Fetched data:', ruangKelas)
```

### 7. Update Tidak Tersimpan

**Symptoms:**
- Klik "Simpan" tapi data tidak berubah

**Possible Causes:**
- Validation error
- API error
- Network issue

**Solutions:**
```bash
# 1. Check browser console
F12 → Console tab

# 2. Check network tab
F12 → Network tab → /api/ruang-kelas/update
# Check request payload & response

# 3. Check validation
# Ensure kodeRuangan & namaRuangan not empty

# 4. Check database
npx prisma studio
# Verify if updatedAt changed
```

### 8. Soft Delete Tidak Bekerja

**Symptoms:**
- Data benar-benar terhapus
- Data masih muncul setelah delete

**Solutions:**
```bash
# 1. Check delete API route
# Should use UPDATE, not DELETE
await prisma.ruangKelas.update({
  where: { id },
  data: { deletedAt: new Date() }
})

# 2. Check database
npx prisma studio
# Verify deletedAt is set

# 3. Check list query
# Should filter deletedAt: null
where: { deletedAt: null }
```

### 9. TypeScript Errors

**Symptoms:**
- Red squiggly lines in VSCode
- Build errors

**Solutions:**
```bash
# 1. Regenerate Prisma Client
npx prisma generate

# 2. Restart TypeScript server
VSCode: Ctrl+Shift+P → "TypeScript: Restart TS Server"

# 3. Check imports
# Ensure correct import paths

# 4. Check types
# Verify RuangKelas interface matches schema
```

### 10. Performance Issues

**Symptoms:**
- Slow loading
- UI lag

**Solutions:**
```bash
# 1. Check database query
# Add index if needed (already on kodeRuangan)

# 2. Limit results
# Add pagination if many records

# 3. Optimize component
# Use React.memo if needed

# 4. Check network
# Slow API response?
```

## Debug Checklist

When something goes wrong:

1. ✅ Check browser console (F12)
2. ✅ Check network tab (F12 → Network)
3. ✅ Check database (npx prisma studio)
4. ✅ Check user role (should be ADMIN)
5. ✅ Check session (cookies)
6. ✅ Verify Prisma schema synced
7. ✅ Check API route logs
8. ✅ Hard refresh browser (Ctrl+F5)
9. ✅ Restart dev server
10. ✅ Clear browser cache

## Useful Commands

```bash
# View database
npx prisma studio

# Sync schema
npx prisma generate
npx prisma db push

# Reset database (CAUTION: deletes all data)
npx prisma migrate reset

# Check logs
# In terminal where dev server runs

# Run setup
scripts\setup-ruang-kelas.bat
```

## Getting Help

If issue persists:

1. Check documentation:
   - RUANG_KELAS_SETUP.md
   - docs/RUANG_KELAS_MANAGEMENT_GUIDE.md
   - RUANG_KELAS_CODE_OVERVIEW.md

2. Check implementation:
   - Review RUANG_KELAS_IMPLEMENTATION_SUMMARY.md

3. Run tests:
   - Follow RUANG_KELAS_TESTING_CHECKLIST.md

4. Check similar features:
   - Compare with Prodi or MataKuliah implementation

## Contact

For additional support, create an issue in the repository with:
- Error message
- Steps to reproduce
- Browser console logs
- Network tab screenshot
- Database state (if relevant)
