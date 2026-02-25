# Panduan Perhitungan Jumlah Pertemuan

## Deskripsi
Sistem secara otomatis menghitung jumlah pertemuan yang sudah berjalan untuk setiap mata kuliah berdasarkan data presensi yang telah diinput.

## Cara Kerja

### Patokan Perhitungan
Jumlah pertemuan dihitung berdasarkan:
- **Data Presensi**: Menghitung jumlah tanggal unik yang ada di tabel presensi
- **Per Mata Kuliah**: Setiap mata kuliah dihitung terpisah
- **Otomatis Update**: Setiap kali guru input presensi, jumlah pertemuan akan terupdate

### Formula
```
Jumlah Pertemuan = COUNT(DISTINCT tanggal) 
WHERE mataKuliahId = X 
AND deletedAt IS NULL
```

## Tampilan Jumlah Pertemuan

### 1. Halaman Daftar Makul Ajar
- Ditampilkan di card setiap mata kuliah
- Icon: 📋 (clipboard)
- Format: "X Pertemuan"
- Contoh: "5 Pertemuan"

### 2. Halaman Detail Kelas
- Ditampilkan di Stats Card bagian atas
- Icon: 📅 (calendar)
- Posisi: Card kedua dari kiri
- Update otomatis setelah input presensi

## Keuntungan Sistem Ini

### 1. Akurat
- Berdasarkan data presensi aktual
- Tidak perlu input manual
- Tidak bisa salah hitung

### 2. Real-time
- Update otomatis setiap input presensi
- Tidak perlu refresh manual
- Langsung terlihat di dashboard

### 3. Konsisten
- Satu sumber data (tabel presensi)
- Tidak ada duplikasi data
- Mudah di-maintain

### 4. Fleksibel
- Tidak terikat jadwal tetap
- Memperhitungkan pertemuan yang dibatalkan
- Memperhitungkan pertemuan tambahan

## Contoh Kasus

### Kasus 1: Pertemuan Normal
```
Tanggal Presensi:
- 2024-01-08 (Senin)
- 2024-01-15 (Senin)
- 2024-01-22 (Senin)

Jumlah Pertemuan: 3
```

### Kasus 2: Ada Pertemuan yang Dibatalkan
```
Tanggal Presensi:
- 2024-01-08 (Senin)
- 2024-01-15 (Senin)
- (2024-01-22 dibatalkan, tidak ada presensi)
- 2024-01-29 (Senin)

Jumlah Pertemuan: 3 (bukan 4)
```

### Kasus 3: Ada Pertemuan Tambahan
```
Tanggal Presensi:
- 2024-01-08 (Senin)
- 2024-01-10 (Rabu) - Pertemuan tambahan
- 2024-01-15 (Senin)

Jumlah Pertemuan: 3
```

## Catatan Penting

### Data Presensi Dihapus
- Jika presensi dihapus (soft delete), tidak dihitung
- Hanya presensi dengan `deletedAt = NULL` yang dihitung

### Presensi Duplikat
- Sistem mencegah duplikat presensi di tanggal yang sama
- Satu tanggal = satu pertemuan, meskipun ada banyak siswa

### Pertemuan Tanpa Presensi
- Jika guru belum input presensi, pertemuan tidak terhitung
- Guru harus input presensi untuk setiap pertemuan

## Troubleshooting

### Jumlah Pertemuan Tidak Update
**Solusi:**
1. Pastikan presensi sudah berhasil disimpan
2. Refresh halaman (F5)
3. Cek apakah ada error di console browser

### Jumlah Pertemuan Tidak Sesuai
**Kemungkinan Penyebab:**
1. Ada presensi yang dihapus
2. Guru belum input presensi untuk beberapa pertemuan
3. Ada presensi yang statusnya `deletedAt` tidak null

**Cara Cek:**
1. Buka tab Presensi
2. Lihat daftar tanggal yang ada
3. Hitung manual jumlah tanggal unik

### Jumlah Pertemuan Kosong (0)
**Penyebab:**
- Belum ada presensi yang diinput untuk mata kuliah ini

**Solusi:**
- Input presensi minimal untuk 1 pertemuan

## API Response

### GET /api/makul-ajar
```json
{
  "success": true,
  "pengajaran": [
    {
      "id": "uuid",
      "mataKuliah": {...},
      "jumlahPertemuan": 5
    }
  ]
}
```

### GET /api/makul-ajar/[id]
```json
{
  "success": true,
  "pengajaran": {...},
  "jumlahPertemuan": 5
}
```

## Pengembangan Lebih Lanjut

Fitur yang bisa ditambahkan:
1. **Target Pertemuan**: Set target jumlah pertemuan per semester
2. **Progress Bar**: Visualisasi progress pertemuan
3. **Reminder**: Notifikasi jika pertemuan kurang dari target
4. **Laporan**: Export data pertemuan per mata kuliah
5. **Grafik**: Visualisasi tren kehadiran per pertemuan
