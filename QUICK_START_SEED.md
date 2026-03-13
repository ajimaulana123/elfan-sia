# Quick Start: Menjalankan Seed Script

## TL;DR - Langsung Jalankan

```bash
npm run seed:nilai:dwi-wulan-1
```

atau dengan bun:

```bash
bun run seed:nilai:dwi-wulan-1
```

## Apa yang Terjadi?

Script akan otomatis memasukkan:
- ✅ Nilai (Formatif, Kompetensi, Portofolio) untuk 16 siswa × 3 mata kuliah
- ✅ Deskripsi kompetensi untuk setiap siswa
- ✅ Catatan guru untuk setiap siswa

**Total:** 48 siswa × 3 mata kuliah = 144 nilai + 48 deskripsi

## Prasyarat Checklist

Sebelum menjalankan, pastikan:
- [ ] Database terhubung
- [ ] Ketiga mata kuliah ada: "Desain Kreatif Digital", "UI/UX Design 1", "Desain Kreatif AI"
- [ ] Guru sudah di-assign ke ketiga mata kuliah
- [ ] 16 mahasiswa sudah terdaftar dengan NIM 25.15.00214 - 25.15.00229
- [ ] Dwi Wulan 1 sudah dibuat

## Expected Output

```
🚀 Memulai input data nilai Dwi Wulan 1...

============================================================
📚 Memproses: Desain Kreatif Digital
============================================================
✅ Mata kuliah ditemukan: Desain Kreatif Digital (ID: xxx)
✅ Guru ditemukan: Nama Guru
✅ Dwi Wulan ditemukan: Dwi Wulan 1

✅ 25.15.00214 - Abdullah Revo Al-Haris
✅ 25.15.00215 - Andi Indra Praseyta
... (14 siswa lainnya)

📊 Desain Kreatif Digital:
   ✅ Berhasil: 16
   ❌ Gagal: 0

[Proses UI/UX Design 1 dan Desain Kreatif AI...]

============================================================
📊 RINGKASAN TOTAL:
✅ Total Berhasil: 48
❌ Total Gagal: 0
============================================================
```

## Jika Ada Error

### "Mata kuliah tidak ditemukan"
→ Cek nama mata kuliah di database, harus persis:
- Desain Kreatif Digital
- UI/UX Design 1
- Desain Kreatif AI

### "Guru pengampu tidak ditemukan"
→ Pastikan guru sudah di-assign ke mata kuliah

### "Dwi Wulan 1 tidak ditemukan"
→ Buat Dwi Wulan 1 di database terlebih dahulu

### "Siswa tidak ditemukan"
→ Script akan skip siswa yang tidak ada dan lanjut ke siswa berikutnya

## Verifikasi Data

Setelah script selesai, cek di database:

```sql
-- Cek jumlah nilai
SELECT COUNT(*) FROM nilai 
WHERE mataKuliahId IN (
  SELECT id FROM mata_kuliah 
  WHERE nama IN ('Desain Kreatif Digital', 'UI/UX Design 1', 'Desain Kreatif AI')
);
-- Hasil: 144

-- Cek jumlah deskripsi
SELECT COUNT(*) FROM deskripsi_capaian 
WHERE mataKuliahId IN (
  SELECT id FROM mata_kuliah 
  WHERE nama IN ('Desain Kreatif Digital', 'UI/UX Design 1', 'Desain Kreatif AI')
);
-- Hasil: 48
```

## File yang Dibuat

- `scripts/seed-nilai-dwi-wulan-1.ts` - Script utama
- `SEED_SCRIPT_GUIDE.md` - Dokumentasi lengkap
- `SEED_SCRIPT_SUMMARY.md` - Ringkasan detail

## Dokumentasi Lengkap

Untuk informasi lebih detail, lihat `SEED_SCRIPT_GUIDE.md`

---

**Siap? Jalankan:** `npm run seed:nilai:dwi-wulan-1`
