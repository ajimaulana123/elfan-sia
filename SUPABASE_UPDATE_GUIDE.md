# Panduan Update Role di Supabase SQL Editor

## 🎯 Tujuan
Menambahkan pilihan "GURU" di kolom role dan update data KARYAWAN → GURU

## 📋 Langkah-langkah

### Step 1: Buka Supabase SQL Editor

1. Login ke Supabase Dashboard: https://supabase.com
2. Pilih project Anda
3. Klik menu **"SQL Editor"** di sidebar kiri
4. Klik **"New query"**

### Step 2: Pilih Script yang Akan Digunakan

**Pilihan A: Simple Version (Recommended)** ⭐
- File: `supabase-simple-update.sql`
- Jalankan section per section
- Lebih mudah dipahami

**Pilihan B: Complete Version**
- File: `supabase-update-role.sql`
- Jalankan semua sekaligus
- Lebih lengkap dengan verifikasi

## 🚀 Cara Menggunakan (Simple Version)

### Section 1: Add GURU to Enum

Copy dan paste ke SQL Editor:

```sql
ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'GURU';
```

Klik **"RUN"** atau tekan `Ctrl+Enter`

**Expected Output:**
```
Success. No rows returned
```

---

### Section 2: Check Current Data

Copy dan paste:

```sql
SELECT role, COUNT(*) as total 
FROM users 
GROUP BY role;
```

Klik **"RUN"**

**Expected Output:**
```
role       | total
-----------|------
ADMIN      | 1
KARYAWAN   | 12
MAHASISWA  | 17
```

---

### Section 3: Update KARYAWAN to GURU

Copy dan paste:

```sql
UPDATE users 
SET role = 'GURU' 
WHERE role = 'KARYAWAN';
```

Klik **"RUN"**

**Expected Output:**
```
Success. 12 rows affected
```

---

### Section 4: Verify Update

Copy dan paste:

```sql
SELECT role, COUNT(*) as total 
FROM users 
GROUP BY role;
```

Klik **"RUN"**

**Expected Output:**
```
role       | total
-----------|------
ADMIN      | 1
GURU       | 12    ← Updated!
MAHASISWA  | 17
```

---

## ✅ Verifikasi di Table Editor

### 1. Buka Table Editor
- Klik menu **"Table Editor"** di sidebar
- Pilih table **"users"**

### 2. Filter by Role
- Klik kolom **"role"**
- Filter: `role = GURU`
- Pastikan ada 12 users

### 3. Check Dropdown
- Klik cell di kolom **"role"**
- Dropdown sekarang menampilkan:
  - ADMIN
  - GURU ✅ (baru ditambahkan)
  - KARYAWAN
  - MAHASISWA

## 🎨 Visual Guide

### Before Update:
```
┌─────────────────────────┬──────────────┐
│ email                   │ role         │
├─────────────────────────┼──────────────┤
│ dewan.asatidz@...       │ ADMIN        │
│ junaedy.alfan@...       │ KARYAWAN ❌  │
│ atie.aflahah@...        │ KARYAWAN ❌  │
│ ...                     │ KARYAWAN ❌  │
│ abdullah.revo@...       │ MAHASISWA    │
└─────────────────────────┴──────────────┘
```

### After Update:
```
┌─────────────────────────┬──────────────┐
│ email                   │ role         │
├─────────────────────────┼──────────────┤
│ dewan.asatidz@...       │ ADMIN        │
│ junaedy.alfan@...       │ GURU ✅      │
│ atie.aflahah@...        │ GURU ✅      │
│ ...                     │ GURU ✅      │
│ abdullah.revo@...       │ MAHASISWA    │
└─────────────────────────┴──────────────┘
```

## 🔍 Troubleshooting

### Error: "type 'Role' already has value 'GURU'"
**Artinya**: GURU sudah ada di enum
**Solusi**: Skip Section 1, langsung ke Section 3

### Error: "permission denied"
**Artinya**: User tidak punya permission
**Solusi**: Login sebagai admin atau owner project

### Update berhasil tapi tidak ada rows affected
**Artinya**: Tidak ada user dengan role KARYAWAN
**Solusi**: Cek dengan query:
```sql
SELECT * FROM users WHERE role = 'KARYAWAN';
```

### Enum tidak muncul di dropdown
**Solusi**: 
1. Refresh browser
2. Clear cache
3. Logout dan login ulang ke Supabase

## 📊 Verification Queries

### Check Enum Values
```sql
SELECT enumlabel as role_value
FROM pg_type t 
JOIN pg_enum e ON t.oid = e.enumtypid  
WHERE t.typname = 'Role'
ORDER BY e.enumsortorder;
```

### Check All GURU Users
```sql
SELECT id, email, role, created_at
FROM users
WHERE role = 'GURU'
ORDER BY email;
```

### Check if KARYAWAN Still Exists
```sql
SELECT COUNT(*) as remaining_karyawan
FROM users
WHERE role = 'KARYAWAN';
```
Expected: 0

## 🎉 Success Indicators

✅ Section 1: "Success. No rows returned"
✅ Section 2: Shows KARYAWAN count
✅ Section 3: "Success. 12 rows affected"
✅ Section 4: Shows GURU count = 12, KARYAWAN count = 0
✅ Table Editor: Dropdown shows GURU option
✅ Table Editor: Filter GURU shows 12 users

## 📝 Next Steps

Setelah update di Supabase:

1. **Test aplikasi**
   ```bash
   npm run dev
   ```

2. **Login sebagai guru**
   - Email: `haqqi.alfath@example.com`
   - Password: `123123`

3. **Verifikasi UI**
   - Badge menampilkan "Guru" 🔵
   - Menu "Makul Ajar" muncul
   - Menu "Profile" muncul

## 🔄 Rollback (Jika Diperlukan)

Jika ada masalah, rollback dengan:

```sql
UPDATE users 
SET role = 'KARYAWAN' 
WHERE role = 'GURU';
```

## 📁 Files

- `supabase-simple-update.sql` - Simple version (recommended)
- `supabase-update-role.sql` - Complete version with verification
- `SUPABASE_UPDATE_GUIDE.md` - This guide

## 💡 Tips

1. **Backup dulu**: Export table users sebelum update
2. **Test di development**: Jika punya dev database, test dulu
3. **Run section by section**: Jangan langsung run semua
4. **Verify each step**: Cek hasil setiap query
5. **Keep SQL Editor open**: Jangan close sampai selesai verify

---

**Happy updating! 🚀**
