# Data Seed Information

Data guru/karyawan dan mata kuliah telah berhasil dimasukkan ke database!

## 📊 Data yang Dimasukkan

### Dosen/Guru (16 orang):
1. Dewan Asatidz - `dewan.asatidz@example.com`
2. Ust. Junaedy Alfan - `junaedy.alfan@example.com`
3. Ustzh. Atie Aflahah - `atie.aflahah@example.com`
4. Ust. Rizal Al Maududy - `rizal.maududy@example.com`
5. Ust. Qoid Asykari - `qoid.asykari@example.com`
6. Ustzh. Evi Fitriana Hanifah, LC. - `evi.fitriana@example.com`
7. Ust. Arif Fatoni Rohman, S.Ds. - `arif.fatoni@example.com`
8. Ust. Herlambang Gilang SN. - `herlambang.gilang@example.com`
9. Ust. M. Haqqi Alfath, S.Kom - `haqqi.alfath@example.com`
10. Ust. Aji Maulana - `aji.maulana@example.com`
11. Ust. Hadi Wibowo, S.T - `hadi.wibowo@example.com`
12. Ustzh. Haliza Assyifa M., A.Md - `haliza.assyifa@example.com`
13. Ust. Akbar Ramadhan, S.Ds - `akbar.ramadhan@example.com`
14. Pembina - `pembina@example.com`
15. Asisten Dosen (Wali Kelas) - `asisten.dosen@example.com`
16. Mahasantri - `mahasantri@example.com`

### Mata Kuliah (16):
- [A] Morning Spirit
- [B] Adab Filsafis
- [C] Parenting
- [D] Adab Praktis
- [E] Fadhilah Amal
- [F] Tsaqofah Islamiyah
- [G] Kreativ Digital Profesional
- [H] Kreativ AI Profesional
- [I] Programming
- [J] AI Engineering
- [K] Teknologi & Inovasi Digital (IOT)
- [L] UI/UX
- [M] Eksplorasi & Fortpolio
- [N] Super Star
- [O] Literasi
- [P] Elfan Teaching

### Pengajaran Mata Kuliah (5):
1. **Ust. Herlambang Gilang SN.** mengampu **Kreativ AI Profesional**
   - Hari: Senin
   - Semester: Dwi Wulan 1
   - Tahun Ajaran: 2024/2025
   - Jumlah Siswa: 30

2. **Mahasantri** mengampu **Elfan Teaching**
   - Hari: Senin, Selasa, Rabu
   - Semester: Dwi Wulan 1
   - Tahun Ajaran: 2024/2025
   - Jumlah Siswa: 30

3. **Ust. Aji Maulana** mengampu **AI Engineering**
   - Hari: Selasa, Rabu
   - Semester: Dwi Wulan 1
   - Tahun Ajaran: 2024/2025
   - Jumlah Siswa: 30

4. **Ust. M. Haqqi Alfath, S.Kom** mengampu **Programming**
   - Hari: Kamis, Jumat
   - Semester: Dwi Wulan 1
   - Tahun Ajaran: 2024/2025
   - Jumlah Siswa: 30

5. **Ustzh. Haliza Assyifa M., A.Md** mengampu **UI/UX**
   - Hari: Sabtu
   - Semester: Dwi Wulan 1
   - Tahun Ajaran: 2024/2025
   - Jumlah Siswa: 30

## 🔑 Login Information

**Default Password untuk semua user:** `password123`

### Contoh Login:

**Untuk melihat Makul Ajar sebagai Ust. Herlambang Gilang:**
- Email: `herlambang.gilang@example.com`
- Password: `password123`

**Untuk melihat Makul Ajar sebagai Ust. M. Haqqi Alfath:**
- Email: `haqqi.alfath@example.com`
- Password: `password123`

**Untuk melihat Makul Ajar sebagai Ustzh. Haliza Assyifa:**
- Email: `haliza.assyifa@example.com`
- Password: `password123`

## 📝 Cara Menggunakan

1. **Start development server:**
   ```bash
   npm run dev
   ```

2. **Login** dengan salah satu email di atas dan password `password123`

3. **Klik menu "Makul Ajar"** di sidebar

4. **Lihat daftar** mata kuliah yang diampu

5. **Klik "Lihat Detail"** untuk informasi lengkap

## 🔄 Menjalankan Seed Ulang

Jika ingin menjalankan seed ulang (misalnya setelah reset database):

```bash
npm run db:seed
```

Script akan:
- ✅ Membuat user jika belum ada (upsert)
- ✅ Membuat mata kuliah jika belum ada (upsert)
- ✅ Membuat pengajaran jika belum ada (check duplicate)
- ✅ Tidak akan membuat data duplikat

## 📊 Melihat Data di Database

Untuk melihat data di database:

```bash
npm run db:studio
```

Kemudian buka browser dan lihat:
- Tabel `users` - Daftar dosen/guru
- Tabel `profiles` - Profile dosen/guru
- Tabel `mata_kuliah` - Daftar mata kuliah
- Tabel `pengajaran_mata_kuliah` - Relasi pengajaran

## ✏️ Mengedit Data

### Mengubah Jumlah Siswa:
1. Buka Prisma Studio: `npm run db:studio`
2. Pilih tabel `pengajaran_mata_kuliah`
3. Edit field `jumlahSiswa`
4. Save

### Menambah Pengajaran Baru:
1. Buka Prisma Studio
2. Pilih tabel `pengajaran_mata_kuliah`
3. Klik "Add record"
4. Isi:
   - `guruId`: Copy dari tabel users
   - `mataKuliahId`: Copy dari tabel mata_kuliah
   - `semester`: "Dwi Wulan 1"
   - `tahunAjaran`: "2024/2025"
   - `jumlahSiswa`: 30
   - `status`: true
5. Save

### Mengubah Password User:
Password di-hash dengan bcrypt, jadi tidak bisa diedit langsung.
Untuk mengubah password, gunakan fitur "Edit" di User Management (jika admin).

## 🎯 Next Steps

1. ✅ Data sudah masuk
2. ✅ Login dengan salah satu akun dosen
3. ✅ Lihat menu "Makul Ajar"
4. ✅ Test fitur detail
5. 📝 Tambahkan lebih banyak pengajaran jika perlu
6. 📝 Update jumlah siswa sesuai data aktual
7. 📝 Tambahkan semester lain (Dwi Wulan 2, 3, dst)

## 🔧 Troubleshooting

### Seed gagal dengan error "Unique constraint"
- **Penyebab**: Data sudah ada di database
- **Solusi**: Script sudah menggunakan upsert, jadi aman dijalankan berulang kali

### User tidak bisa login
- **Penyebab**: Password salah atau user belum dibuat
- **Solusi**: Pastikan menggunakan password `password123`

### Menu "Makul Ajar" tidak muncul
- **Penyebab**: User bukan KARYAWAN atau ADMIN
- **Solusi**: Semua user yang di-seed sudah role KARYAWAN

### Data tidak muncul di "Makul Ajar"
- **Penyebab**: User belum memiliki pengajaran
- **Solusi**: Tambahkan data pengajaran di Prisma Studio
