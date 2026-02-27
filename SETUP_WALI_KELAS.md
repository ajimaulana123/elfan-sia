# 🚀 Setup Wali Kelas - Panduan Lengkap

## ⚠️ PENTING: Ikuti urutan ini dengan benar!

### Langkah 1: Jalankan SQL Script di Supabase

1. **Buka Supabase Dashboard** → SQL Editor
2. **Copy semua isi file** `supabase-wali-kelas-setup.sql`
3. **Paste di SQL Editor**
4. **Klik "Run"** atau tekan `Ctrl+Enter`
5. **Tunggu sampai selesai** - Anda akan melihat hasil query di bawah

**Hasil yang diharapkan:**
- ✅ Column `isWaliKelas` ditambahkan
- ✅ Table `catatan_wali_kelas` dibuat
- ✅ Indexes dibuat
- ✅ 2 guru wali di-assign (Junaedy & Atie)
- ✅ 12 siswa di-assign ke guru wali

---

### Langkah 2: Sync Prisma dengan Database

**Stop development server dulu** (tekan `Ctrl+C` di terminal)

Kemudian jalankan:

```bash
npx prisma db pull
```

**Output yang diharapkan:**
```
Prisma schema loaded from prisma\schema.prisma
Datasource "db": PostgreSQL database "..."

✔ Introspected 15 models and wrote them into prisma\schema.prisma in XXXms
```

---

### Langkah 3: Generate Prisma Client

```bash
npx prisma generate
```

**Output yang diharapkan:**
```
✔ Generated Prisma Client (v6.19.2) to .\node_modules\@prisma\client in XXXms
```

---

### Langkah 4: Restart Development Server

```bash
bun run dev
```

---

### Langkah 5: Test

1. **Buka browser**: http://localhost:3000
2. **Login sebagai Admin**: dewan.asaid2@example.com
3. **Klik menu**: "Manajemen Wali Kelas"
4. **Anda akan melihat**:
   - 2 Guru Wali (Junaedy & Atie)
   - Masing-masing punya 6 siswa perwalian

---

## 🧪 Verifikasi di Supabase

Jalankan query ini di SQL Editor untuk memastikan setup berhasil:

```sql
-- Check guru wali
SELECT 
  u.email,
  u."isWaliKelas",
  p."namaLengkap",
  COUNT(m.id) as jumlah_siswa
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
LEFT JOIN users m ON m."guruWaliId" = u.id
WHERE u."isWaliKelas" = true
GROUP BY u.id, u.email, u."isWaliKelas", p."namaLengkap";
```

**Hasil yang diharapkan:**
| email | isWaliKelas | namaLengkap | jumlah_siswa |
|-------|-------------|-------------|--------------|
| junaedy.alfan@example.com | true | Ust. Junaedy Alfan | 6 |
| atie.aflahah@example.com | true | Ustzh. Atie Aflahah | 6 |

---

## ❌ Troubleshooting

### Error: "Unknown argument `isWaliKelas`"
**Penyebab**: Prisma Client belum di-generate ulang
**Solusi**: Jalankan `npx prisma generate` lagi

### Error: "column does not exist"
**Penyebab**: SQL script belum dijalankan di Supabase
**Solusi**: Jalankan `supabase-wali-kelas-setup.sql` di SQL Editor

### Error: "relation does not exist"
**Penyebab**: Table `catatan_wali_kelas` belum dibuat
**Solusi**: Jalankan SQL script lengkap

---

## 📋 Checklist

- [ ] SQL script dijalankan di Supabase
- [ ] `npx prisma db pull` berhasil
- [ ] `npx prisma generate` berhasil
- [ ] Development server di-restart
- [ ] Halaman Wali Kelas bisa dibuka tanpa error
- [ ] Data guru wali muncul (2 guru)

---

## 🎯 Setelah Setup Berhasil

Anda bisa:

1. **Login sebagai Admin** untuk manage wali kelas
2. **Login sebagai Guru Wali** untuk lihat siswa perwalian:
   - Email: `junaedy.alfan@example.com`
   - Password: (password yang ada di database)
   - Menu "Perwalian" akan muncul di sidebar

3. **Test fitur**:
   - Lihat daftar siswa perwalian
   - Lihat summary (nilai, kehadiran)
   - Tambah catatan (coming soon - Phase 2)

---

## 📞 Butuh Bantuan?

Jika masih error, kirim screenshot error lengkap beserta:
1. Output dari `npx prisma db pull`
2. Output dari `npx prisma generate`
3. Error message di browser/terminal
