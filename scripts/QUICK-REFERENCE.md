# ⚡ Quick Reference - Script Input Nilai

## 🎯 Tujuan
Input otomatis nilai, deskripsi capaian, dan catatan guru untuk 16 mahasiswa mata kuliah **Desain Kreatif Digital 1**.

## 📁 File-file Script

| File | Tipe | Deskripsi | Rekomendasi |
|------|------|-----------|------------|
| `input-nilai-otomatis.js` | JavaScript | Script dasar | Untuk quick setup |
| `input-nilai-otomatis.ts` | TypeScript | Script dasar | Untuk development |
| `input-nilai-advanced.ts` | TypeScript | Dengan retry & error handling | ⭐ Production |
| `input-nilai-helper.ts` | TypeScript | Helper functions | Untuk custom scripts |

## 🚀 Cara Cepat

### 1. Setup Environment
```bash
# Copy template
cp scripts/.env.example scripts/.env.local

# Edit dengan nilai yang sesuai
# BASE_URL, GURU_ID, MATA_KULIAH_ID, AUTH_TOKEN
```

### 2. Jalankan Script
```bash
# Menggunakan npm script (recommended)
npm run input:nilai

# Atau langsung
npx ts-node scripts/input-nilai-advanced.ts
```

### 3. Verifikasi
- Cek output di console
- Lihat ringkasan hasil
- Verifikasi di database atau UI

## 📋 Data Input

**16 Mahasiswa** dengan:
- ✓ Nilai Formatif
- ✓ Nilai Kompetensi  
- ✓ Nilai Portofolio
- ✓ Deskripsi Capaian
- ✓ Catatan Guru

## 🔑 Environment Variables

```bash
BASE_URL=http://localhost:3000              # URL server
GURU_ID=your-guru-id                        # ID guru pengajar
MATA_KULIAH_ID=your-mata-kuliah-id          # ID mata kuliah
AUTH_TOKEN=your-auth-token                  # Token autentikasi
```

## 🔍 Cara Mendapat ID

### GURU_ID
```sql
SELECT id FROM users WHERE role = 'GURU' AND nama LIKE '%[nama guru]%';
```

### MATA_KULIAH_ID
```sql
SELECT id FROM mata_kuliah WHERE nama LIKE '%Desain Kreatif Digital 1%';
```

### AUTH_TOKEN
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "guru@example.com", "password": "password"}'
```

## ✅ Output Sukses

```
🚀 Memulai input data...

📝 Memproses: Abdullah Revo Al-Haris (25.15.00214)
  ✓ Nilai Formatif: 80
  ✓ Nilai Kompetensi: 75
  ✓ Nilai Portofolio: 75
  ✓ Deskripsi Capaian: ...
  ✓ Catatan Guru: ...
  📊 Nilai Akhir: 76.67

...

============================================================
📊 RINGKASAN INPUT DATA
============================================================
✓ Berhasil: 16 mahasiswa
✗ Gagal: 0 mahasiswa
📈 Total: 16 mahasiswa
============================================================
```

## ❌ Error Handling

| Error | Penyebab | Solusi |
|-------|----------|--------|
| Unauthorized | Token invalid | Update AUTH_TOKEN |
| Siswa tidak ditemukan | NIM salah | Verifikasi NIM di DB |
| Mata kuliah tidak ditemukan | ID salah | Verifikasi MATA_KULIAH_ID |
| Nilai invalid | Nilai > 100 | Periksa data nilai |
| Anda bukan wali kelas | Guru bukan wali | Login dengan guru wali |

## 📊 Daftar Mahasiswa

| NIM | Nama | Formatif | Kompetensi | Portofolio |
|-----|------|----------|-----------|-----------|
| 25.15.00214 | Abdullah Revo Al-Haris | 80 | 75 | 75 |
| 25.15.00215 | Andi Indra Praseya | 80 | 73.33 | 77.5 |
| 25.15.00216 | Dzaky Rabbani | 80 | 0 | 75 |
| 25.15.00217 | Haisbi Bezgy Nur | 80 | 81.67 | 80 |
| 25.15.00218 | Ifadus Syahidin F.H. El Mauduy | 80 | 75 | 88 |
| 25.15.00219 | Moh. Musa Kholief S. | 80 | 0 | 75 |
| 25.15.00220 | Moh. Nauval Alaudin | 60 | 75 | 82.5 |
| 25.15.00221 | Moh. Salman Alfariyi | 80 | 77.5 | 75 |
| 25.15.00222 | Muh. Fikri Arsyad | 80 | 73.33 | 75 |
| 25.15.00223 | Muh. Ranaulfal Fairi | 80 | 0 | 0 |
| 25.15.00224 | Sayid Naabih Nkiyaffa | 60 | 78.33 | 60 |
| 25.15.00225 | Aika Gazella Putri Istimaz | 80 | 80 | 80 |
| 25.15.00226 | Najwa Aulia Sassykirana | 80 | 75 | 60 |
| 25.15.00227 | Nilna Armina | 80 | 76.67 | 79 |
| 25.15.00228 | Nusaiba Zakiyah | 80 | 73.33 | 76.5 |
| 25.15.00229 | Rif'ah Syamilah | 80 | 75 | 80 |

## 🔐 Security Tips

- ✓ Jangan commit `.env.local`
- ✓ Gunakan environment variables
- ✓ Rotate token secara berkala
- ✓ Gunakan HTTPS untuk production

## 📚 Dokumentasi Lengkap

- [Setup Guide](./SETUP-GUIDE.md)
- [README](./README-INPUT-NILAI.md)
- [Helper Functions](./input-nilai-helper.ts)

## 🆘 Bantuan

1. Cek console output untuk error message
2. Lihat [SETUP-GUIDE.md](./SETUP-GUIDE.md) untuk troubleshooting
3. Verifikasi environment variables
4. Hubungi tim development jika masalah berlanjut

---

**Versi:** 1.0.0 | **Updated:** March 2026
