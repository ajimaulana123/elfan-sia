# CRITICAL: Restart Required

## Problem
Prisma Client is still using the old schema with `code` field in `mata_kuliah` table, but the database has been updated and no longer has this column.

## Error Message
```
The column `mata_kuliah.code` does not exist in the current database.
```

## Solution: Manual Restart

### Step 1: Stop Development Server
Press `Ctrl + C` in your terminal to stop the dev server.

### Step 2: Close VS Code (Important!)
Close VS Code completely to release all file locks on Prisma client files.

### Step 3: Delete Prisma Client Cache
Open Command Prompt or PowerShell and run:

```powershell
cd E:\alwustho\elfan\sia_last
rmdir /s /q node_modules\.prisma
```

Or in PowerShell:
```powershell
Remove-Item -Path "node_modules\.prisma" -Recurse -Force
```

### Step 4: Regenerate Prisma Client
```bash
npx prisma generate
```

### Step 5: Restart VS Code
Open VS Code again.

### Step 6: Start Development Server
```bash
npm run dev
```

## Alternative: Quick Restart (If Above Doesn't Work)

If you still get errors after the above steps:

### Option A: Restart Computer
The simplest solution - restart your computer to release all file locks.

### Option B: Manual Process Kill
1. Open Task Manager (Ctrl + Shift + Esc)
2. Go to "Details" tab
3. Find all `node.exe` processes
4. Right-click each one and select "End Task"
5. Close VS Code
6. Follow steps 3-6 above

## Verification

After restart, check if the error is gone:

1. Open browser to `http://localhost:3000/dashboard/matakuliah`
2. Check browser console - should see:
   - `GET /api/prodi 200`
   - `GET /api/guru 200`
   - `GET /api/matakuliah 200` ← Should be 200, not 500

3. Try creating a new mata kuliah
4. Should work without errors

## Why This Happens

Windows file locking prevents Prisma from updating its generated client files while:
- VS Code is running (TypeScript server holds files)
- Dev server is running (Node.js holds files)
- Any other process is using the files

The only reliable solution is to:
1. Stop all processes
2. Delete the cache
3. Regenerate
4. Restart everything

## Current Database Schema (Correct)

### mata_kuliah
- ✅ id
- ✅ nama
- ✅ sks
- ✅ deskripsi (NEW)
- ✅ status
- ✅ createdAt, updatedAt, deletedAt
- ❌ code (REMOVED - moved to mata_kuliah_prodi)
- ❌ blokKe (REMOVED - moved to mata_kuliah_prodi)

### mata_kuliah_prodi (NEW TABLE)
- ✅ id
- ✅ mataKuliahId
- ✅ prodiId
- ✅ code (MOVED HERE)
- ✅ blokKe (MOVED HERE)
- ✅ status
- ✅ createdAt, updatedAt, deletedAt

## After Successful Restart

You should be able to:
1. ✅ View mata kuliah list
2. ✅ Create new mata kuliah with multiple prodi
3. ✅ Auto-generate unique codes per prodi
4. ✅ Assign guru to each prodi
5. ✅ See prodi assignments in the list

## Need Help?

If you still encounter issues after following all steps:

1. Check if database migration was successful:
   ```sql
   -- Run in Supabase SQL Editor
   SELECT column_name 
   FROM information_schema.columns 
   WHERE table_name = 'mata_kuliah';
   ```
   
   Should NOT show `code` or `blokKe` columns.

2. Check if mata_kuliah_prodi table exists:
   ```sql
   SELECT * FROM mata_kuliah_prodi LIMIT 1;
   ```
   
   Should return data or empty result (not error).

3. Verify Prisma schema file has correct structure (no `code` in mata_kuliah model).
