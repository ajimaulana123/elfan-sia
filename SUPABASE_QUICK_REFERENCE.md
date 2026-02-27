rs"** table
3. Filter: `role = GURU`
4. Should see 12 users

---

## Test Login

```
Email: haqqi.alfath@example.com
Password: 123123
```

Check:
- ✅ Badge shows "Guru"
- ✅ Menu "Makul Ajar" visible
- ✅ Menu "Profile" visible

---

## Rollback (If Needed)

```sql
UPDATE users SET role = 'KARYAWAN' WHERE role = 'GURU';
```

---

**That's it! 🎉**

For detailed guide: `SUPABASE_UPDATE_GUIDE.md`
 17
```

### After Update:
```
ADMIN: 1
GURU: 12 ✅
MAHASISWA: 17
```

---

## Where to Run

1. Login: https://supabase.com
2. Select your project
3. Click **"SQL Editor"** (sidebar)
4. Click **"New query"**
5. Paste commands
6. Click **"RUN"**

---

## Verification

### In SQL Editor:
```sql
SELECT * FROM users WHERE role = 'GURU';
```
Should return 12 rows

### In Table Editor:
1. Click **"Table Editor"**
2. Select **"useCommands

### 1️⃣ Add GURU to Enum
```sql
ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'GURU';
```

### 2️⃣ Check Current Data
```sql
SELECT role, COUNT(*) as total FROM users GROUP BY role;
```

### 3️⃣ Update KARYAWAN → GURU
```sql
UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';
```

### 4️⃣ Verify Update
```sql
SELECT role, COUNT(*) as total FROM users GROUP BY role;
```

---

## Expected Results

### Before Update:
```
ADMIN: 1
KARYAWAN: 12
MAHASISWA:# 🚀 Supabase Quick Reference

## Copy-Paste 