# 🚀 START HERE: Update Database KARYAWAN → GURU

## ⚡ Quick Start (3 Steps)

### Step 1: Backup Database (IMPORTANT!)
```bash
# Skip jika development/testing
# Untuk production, backup dulu!
```

### Step 2: Run Update Script

**Windows:**
```bash
update-database.bat
```

**Linux/Mac:**
```bash
chmod +x update-database.sh
./update-database.sh
```

### Step 3: Verify & Test
```bash
# 1. Check database
npx prisma studio

# 2. Test app
npm run dev
```

## ✅ Done!

Login dengan:
- Email: `haqqi.alfath@example.com`
- Password: `123123`

Cek:
- Badge menampilkan "Guru" ✅
- Menu "Makul Ajar" muncul ✅

---

## 📚 Need More Info?

- **Quick Guide**: `README_UPDATE_DATABASE.md`
- **Detailed Guide**: `UPDATE_DATABASE_GUIDE.md`
- **Summary**: `DATABASE_UPDATE_SUMMARY.md`

## 🆘 Troubleshooting

**Error: "Cannot find module 'tsx'"**
```bash
npm install -D tsx
```

**Error: "Invalid enum value"**
```bash
npx prisma generate
```

---

**That's it! 🎉**
