# Visual Guide: Database Update Process

## 📊 Current State vs Target State

```
┌─────────────────────────────────────────────────────────────┐
│                    BEFORE UPDATE                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Database: users table                                      │
│  ┌──────────────────────────┬──────────────┬──────────┐   │
│  │ email                    │ role         │ count    │   │
│  ├──────────────────────────┼──────────────┼──────────┤   │
│  │ dewan.asatidz@...        │ ADMIN        │ 1        │   │
│  │ junaedy.alfan@...        │ KARYAWAN ❌  │          │   │
│  │ atie.aflahah@...         │ KARYAWAN ❌  │          │   │
│  │ rizal.maududy@...        │ KARYAWAN ❌  │ 12       │   │
│  │ ... (9 more)             │ KARYAWAN ❌  │          │   │
│  │ abdullah.revo@...        │ MAHASISWA    │          │   │
│  │ ... (16 more)            │ MAHASISWA    │ 17       │   │
│  └──────────────────────────┴──────────────┴──────────┘   │
│                                                             │
│  UI Display:                                                │
│  ┌─────────────────┐                                       │
│  │ Dropdown Role:  │                                       │
│  │ • ADMIN         │                                       │
│  │ • KARYAWAN ❌   │ ← Shows in dropdown                   │
│  │ • MAHASISWA     │                                       │
│  └─────────────────┘                                       │
│                                                             │
│  Badge Display: [KARYAWAN] ❌ (all caps, not friendly)    │
│                                                             │
└─────────────────────────────────────────────────────────────┘

                            ⬇️
                    UPDATE PROCESS
                            ⬇️

┌─────────────────────────────────────────────────────────────┐
│                     AFTER UPDATE                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Database: users table                                      │
│  ┌──────────────────────────┬──────────────┬──────────┐   │
│  │ email                    │ role         │ count    │   │
│  ├──────────────────────────┼──────────────┼──────────┤   │
│  │ dewan.asatidz@...        │ ADMIN        │ 1        │   │
│  │ junaedy.alfan@...        │ GURU ✅      │          │   │
│  │ atie.aflahah@...         │ GURU ✅      │          │   │
│  │ rizal.maududy@...        │ GURU ✅      │ 12       │   │
│  │ ... (9 more)             │ GURU ✅      │          │   │
│  │ abdullah.revo@...        │ MAHASISWA    │          │   │
│  │ ... (16 more)            │ MAHASISWA    │ 17       │   │
│  └──────────────────────────┴──────────────┴──────────┘   │
│                                                             │
│  UI Display:                                                │
│  ┌─────────────────┐                                       │
│  │ Dropdown Role:  │                                       │
│  │ • ADMIN         │                                       │
│  │ • GURU ✅       │ ← Updated in dropdown                 │
│  │ • MAHASISWA     │                                       │
│  └─────────────────┘                                       │
│                                                             │
│  Badge Display: [Guru] ✅ (proper case, user-friendly)    │
│  Badge Color: 🔵 Blue (bg-blue-100 text-blue-700)         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Update Process Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    UPDATE WORKFLOW                          │
└─────────────────────────────────────────────────────────────┘

1️⃣  BACKUP DATABASE
    │
    ├─ pg_dump > backup.sql
    └─ ✅ Safety first!

2️⃣  GENERATE PRISMA CLIENT
    │
    ├─ npx prisma generate
    └─ ✅ Ensure latest schema

3️⃣  RUN UPDATE SCRIPT
    │
    ├─ update-database.bat (Windows)
    ├─ update-database.sh (Linux/Mac)
    └─ npx tsx scripts/update-role-to-guru.ts
    │
    ├─ 📊 Check current data
    ├─ 👥 Show KARYAWAN users
    ├─ 🔄 UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN'
    ├─ ✅ Verify update
    └─ 👨‍🏫 Show GURU users

4️⃣  VERIFY IN PRISMA STUDIO
    │
    ├─ npx prisma studio
    ├─ Open 'users' table
    ├─ Filter: role = 'KARYAWAN' → Should be 0 rows
    └─ Filter: role = 'GURU' → Should be 12 rows

5️⃣  TEST APPLICATION
    │
    ├─ npm run dev
    ├─ Login: haqqi.alfath@example.com / 123123
    ├─ Check badge: Should show "Guru" 🔵
    ├─ Check menu: "Makul Ajar" should be visible
    └─ Test features: Create nilai, presensi, etc.

6️⃣  DONE! 🎉
```

## 🎨 UI Changes Visualization

### Navbar Badge

```
BEFORE:
┌──────────────────────────────────────────┐
│ 📧 haqqi.alfath@example.com  [KARYAWAN] │ ❌
└──────────────────────────────────────────┘

AFTER:
┌──────────────────────────────────────────┐
│ 📧 haqqi.alfath@example.com  [Guru] 🔵  │ ✅
└──────────────────────────────────────────┘
```

### User Management Table

```
BEFORE:
┌────────────────────────────┬──────────────┐
│ Email                      │ Role         │
├────────────────────────────┼──────────────┤
│ junaedy.alfan@example.com  │ [KARYAWAN]   │ ❌
│ atie.aflahah@example.com   │ [KARYAWAN]   │ ❌
└────────────────────────────┴──────────────┘

AFTER:
┌────────────────────────────┬──────────────┐
│ Email                      │ Role         │
├────────────────────────────┼──────────────┤
│ junaedy.alfan@example.com  │ [Guru] 🔵    │ ✅
│ atie.aflahah@example.com   │ [Guru] 🔵    │ ✅
└────────────────────────────┴──────────────┘
```

### Role Dropdown

```
BEFORE:                    AFTER:
┌─────────────┐           ┌─────────────┐
│ ADMIN       │           │ ADMIN       │
│ KARYAWAN ❌ │    →      │ GURU ✅     │
│ MAHASISWA   │           │ MAHASISWA   │
└─────────────┘           └─────────────┘
```

## 📊 Statistics

```
┌─────────────────────────────────────────┐
│         UPDATE STATISTICS               │
├─────────────────────────────────────────┤
│                                         │
│  Total Users: 30                        │
│  ├─ ADMIN: 1 (unchanged)                │
│  ├─ KARYAWAN → GURU: 12 (updated) ✅    │
│  └─ MAHASISWA: 17 (unchanged)           │
│                                         │
│  Files Updated: 35+                     │
│  ├─ Schema: 1                           │
│  ├─ API Routes: 19                      │
│  ├─ Components: 7                       │
│  ├─ Pages: 5                            │
│  └─ Tests: 3                            │
│                                         │
│  Scripts Created: 7                     │
│  ├─ Update scripts: 4                   │
│  └─ Documentation: 3                    │
│                                         │
│  Estimated Time: 2-5 minutes            │
│  ├─ Script execution: ~10 seconds       │
│  ├─ Verification: ~2 minutes            │
│  └─ Testing: ~3 minutes                 │
│                                         │
└─────────────────────────────────────────┘
```

## 🎯 Success Criteria

```
✅ Database Check
   └─ SELECT COUNT(*) FROM users WHERE role = 'KARYAWAN'
      Result: 0 rows ✅

✅ UI Check
   ├─ Badge displays "Guru" (not "KARYAWAN") ✅
   ├─ Badge color is blue 🔵 ✅
   └─ Dropdown shows "GURU" option ✅

✅ Functionality Check
   ├─ Menu "Makul Ajar" visible ✅
   ├─ Menu "Profile" visible ✅
   ├─ Can create nilai ✅
   ├─ Can create presensi ✅
   └─ Can create deskripsi capaian ✅

✅ All checks passed = SUCCESS! 🎉
```

## 🔄 Rollback Visualization

```
If something goes wrong:

┌─────────────────────────────────────────┐
│           ROLLBACK PROCESS              │
├─────────────────────────────────────────┤
│                                         │
│  Option 1: SQL Rollback                 │
│  └─ UPDATE users                        │
│     SET role = 'KARYAWAN'               │
│     WHERE role = 'GURU';                │
│                                         │
│  Option 2: Restore Backup               │
│  └─ psql -U user -d db < backup.sql    │
│                                         │
│  Option 3: Manual via Prisma Studio    │
│  └─ Edit each user manually             │
│                                         │
└─────────────────────────────────────────┘
```

---

**Visual guide complete! 🎨**
