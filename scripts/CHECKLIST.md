# ✅ Checklist - Persiapan Script Input Nilai

Gunakan checklist ini untuk memastikan semua persiapan sudah lengkap sebelum menjalankan script.

## 📋 Pre-Execution Checklist

### 1. Environment Setup
- [ ] File `.env.local` sudah dibuat di folder `scripts/`
- [ ] `BASE_URL` sudah diisi dengan URL server yang benar
- [ ] `GURU_ID` sudah diisi dengan ID guru yang benar
- [ ] `MATA_KULIAH_ID` sudah diisi dengan ID mata kuliah yang benar
- [ ] `AUTH_TOKEN` sudah diisi dengan token yang valid

### 2. Verifikasi Data
- [ ] Server aplikasi sudah berjalan
- [ ] Database sudah terhubung
- [ ] Guru sudah terdaftar di sistem
- [ ] Mata kuliah "Desain Kreatif Digital 1" sudah dibuat
- [ ] 16 mahasiswa sudah terdaftar di sistem

### 3. Verifikasi Akses
- [ ] Token autentikasi masih valid (belum expired)
- [ ] Guru memiliki role GURU atau ADMIN
- [ ] Guru adalah wali kelas (untuk catatan guru)
- [ ] Guru memiliki akses ke mata kuliah tersebut

### 4. Persiapan Script
- [ ] Node.js v16+ sudah terinstall
- [ ] TypeScript sudah terinstall (jika menggunakan .ts)
- [ ] Dependencies sudah diinstall (`npm install`)
- [ ] Script file sudah ada di folder `scripts/`

### 5. Backup Data
- [ ] Database sudah di-backup
- [ ] Data lama sudah di-export (jika ada)
- [ ] Dokumentasi perubahan sudah disiapkan

## 🧪 Testing Checklist

### 1. Test API Manual
- [ ] Jalankan `bash scripts/test-api-manual.sh`
- [ ] Verifikasi response dari setiap endpoint
- [ ] Pastikan tidak ada error 401/403/404

### 2. Test Script Dry-Run
- [ ] Jalankan script dengan 1 mahasiswa terlebih dahulu
- [ ] Verifikasi data berhasil masuk ke database
- [ ] Cek nilai, deskripsi, dan catatan di UI

### 3. Test Error Handling
- [ ] Test dengan token invalid
- [ ] Test dengan GURU_ID yang salah
- [ ] Test dengan MATA_KULIAH_ID yang salah
- [ ] Verifikasi error message yang ditampilkan

## 🚀 Execution Checklist

### 1. Pre-Execution
- [ ] Tutup aplikasi yang tidak perlu
- [ ] Pastikan internet connection stabil
- [ ] Siapkan terminal/console
- [ ] Baca output script dengan teliti

### 2. During Execution
- [ ] Monitor console output
- [ ] Catat waktu mulai dan selesai
- [ ] Jangan tutup terminal sampai selesai
- [ ] Jangan jalankan script lain secara bersamaan

### 3. Post-Execution
- [ ] Cek ringkasan hasil di console
- [ ] Verifikasi jumlah berhasil = 16
- [ ] Cek tidak ada error
- [ ] Catat waktu eksekusi

## ✅ Verification Checklist

### 1. Database Verification
- [ ] Query nilai untuk 16 mahasiswa
  ```sql
  SELECT COUNT(*) FROM nilai WHERE mataKuliahId = 'your-id';
  ```
- [ ] Query deskripsi capaian
  ```sql
  SELECT COUNT(*) FROM deskripsi_capaian WHERE mataKuliahId = 'your-id';
  ```
- [ ] Query catatan guru
  ```sql
  SELECT COUNT(*) FROM catatan_wali_kelas WHERE kategori = 'AKADEMIK';
  ```

### 2. UI Verification
- [ ] Login ke aplikasi
- [ ] Buka halaman nilai untuk mata kuliah
- [ ] Verifikasi 16 mahasiswa ada di list
- [ ] Cek nilai formatif, kompetensi, portofolio
- [ ] Cek deskripsi capaian
- [ ] Cek catatan guru

### 3. Data Integrity
- [ ] Semua nilai antara 0-100
- [ ] Tidak ada nilai duplikat
- [ ] Deskripsi tidak kosong (kecuali yang memang kosong)
- [ ] Catatan tidak kosong (kecuali yang memang kosong)
- [ ] Nilai akhir dihitung dengan benar

## 🔄 Post-Execution Checklist

### 1. Documentation
- [ ] Catat waktu eksekusi
- [ ] Catat jumlah berhasil/gagal
- [ ] Catat error yang terjadi (jika ada)
- [ ] Update dokumentasi jika ada perubahan

### 2. Backup
- [ ] Export data yang baru diinput
- [ ] Backup database
- [ ] Simpan log script

### 3. Communication
- [ ] Inform stakeholders tentang completion
- [ ] Share hasil dengan tim
- [ ] Update status di project management tool

## 🆘 Troubleshooting Checklist

Jika ada error, cek checklist ini:

### Error: Unauthorized
- [ ] Verifikasi AUTH_TOKEN di .env.local
- [ ] Pastikan token belum expired
- [ ] Coba login ulang untuk mendapat token baru
- [ ] Verifikasi role user (harus GURU/ADMIN)

### Error: Siswa tidak ditemukan
- [ ] Verifikasi NIM di database
- [ ] Pastikan mahasiswa sudah terdaftar
- [ ] Cek apakah NIM di script sesuai dengan database
- [ ] Query database untuk confirm

### Error: Mata kuliah tidak ditemukan
- [ ] Verifikasi MATA_KULIAH_ID di .env.local
- [ ] Pastikan mata kuliah sudah dibuat
- [ ] Query database untuk confirm ID
- [ ] Cek apakah nama mata kuliah sesuai

### Error: Nilai invalid
- [ ] Verifikasi semua nilai antara 0-100
- [ ] Cek tidak ada nilai negatif
- [ ] Cek tidak ada nilai > 100
- [ ] Update data di script jika ada kesalahan

### Error: Anda bukan wali kelas
- [ ] Verifikasi guru adalah wali kelas
- [ ] Update GURU_ID dengan guru wali kelas
- [ ] Cek di database apakah guru sudah di-set sebagai wali

## 📊 Success Criteria

Script dianggap berhasil jika:

- ✅ Semua 16 mahasiswa berhasil diproses
- ✅ Tidak ada error di console
- ✅ Ringkasan menunjukkan "Berhasil: 16"
- ✅ Data muncul di database
- ✅ Data muncul di UI aplikasi
- ✅ Nilai akhir dihitung dengan benar
- ✅ Deskripsi dan catatan tersimpan

## 📝 Notes

Gunakan space di bawah untuk mencatat hal-hal penting:

```
Tanggal Eksekusi: _______________
Waktu Mulai: _______________
Waktu Selesai: _______________
Total Durasi: _______________

Jumlah Berhasil: _______________
Jumlah Gagal: _______________

Catatan Penting:
_________________________________
_________________________________
_________________________________

Error yang Terjadi:
_________________________________
_________________________________
_________________________________

Tindakan Lanjutan:
_________________________________
_________________________________
_________________________________
```

## 🎯 Final Checklist

Sebelum menjalankan script, pastikan:

- [ ] Semua item di atas sudah dicek
- [ ] Tidak ada item yang belum selesai
- [ ] Sudah backup data
- [ ] Sudah test API manual
- [ ] Sudah siap untuk eksekusi

**Status:** ☐ Siap Eksekusi | ☐ Belum Siap

---

**Checklist Version:** 1.0.0  
**Last Updated:** March 2026

Jika semua checklist sudah selesai, Anda siap menjalankan script! 🚀
