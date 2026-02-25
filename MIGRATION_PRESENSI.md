# Migrasi Database - Fitur Presensi

## Langkah-langkah Migrasi

Setelah menambahkan model Presensi ke schema Prisma, Anda perlu menjalankan migrasi database.

### 1. Generate Migrasi

Jalankan perintah berikut di terminal:

```bash
npx prisma migrate dev --name add_presensi_with_tanggal
```

Perintah ini akan:
- Membuat file migrasi SQL baru
- Menerapkan perubahan ke database development
- Membuat tabel `presensi` dengan semua field yang diperlukan
- Menambahkan enum `StatusPresensi` (HADIR, SAKIT, IZIN, ALFA)
- Menggunakan field `tanggal` (DATE) sebagai identifier

### 2. Generate Prisma Client

Setelah migrasi berhasil, generate ulang Prisma Client:

```bash
npx prisma generate
```

### 3. Verifikasi Migrasi

Cek apakah tabel sudah dibuat dengan benar:

```bash
npx prisma studio
```

Buka Prisma Studio dan pastikan:
- Tabel `presensi` sudah ada
- Enum `StatusPresensi` sudah terdaftar
- Relasi dengan tabel `users` dan `mata_kuliah` sudah benar

### 4. Restart Development Server

Setelah migrasi selesai, restart server development Anda:

```bash
# Hentikan server yang sedang berjalan (Ctrl+C)
# Kemudian jalankan kembali
npm run dev
# atau
bun dev
```

## Struktur Tabel Presensi

```sql
CREATE TABLE "presensi" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "siswaId" UUID NOT NULL,
  "guruId" UUID NOT NULL,
  "mataKuliahId" UUID NOT NULL,
  "tanggal" DATE NOT NULL,
  "status" "StatusPresensi" NOT NULL,
  "keterangan" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "deletedAt" TIMESTAMP(3),
  
  CONSTRAINT "presensi_siswaId_fkey" FOREIGN KEY ("siswaId") 
    REFERENCES "users"("id") ON DELETE CASCADE,
  CONSTRAINT "presensi_guruId_fkey" FOREIGN KEY ("guruId") 
    REFERENCES "users"("id") ON DELETE CASCADE,
  CONSTRAINT "presensi_mataKuliahId_fkey" FOREIGN KEY ("mataKuliahId") 
    REFERENCES "mata_kuliah"("id") ON DELETE CASCADE
);

CREATE TYPE "StatusPresensi" AS ENUM ('HADIR', 'SAKIT', 'IZIN', 'ALFA');
```

## Troubleshooting

### Error: "Prisma schema validation failed"
- Pastikan syntax di `prisma/schema.prisma` sudah benar
- Cek apakah semua relasi sudah didefinisikan dengan benar

### Error: "Migration failed"
- Pastikan database connection string di `.env` sudah benar
- Cek apakah database server sedang berjalan
- Pastikan user database memiliki permission untuk membuat tabel

### Error: "Type 'StatusPresensi' does not exist"
- Jalankan ulang migrasi: `npx prisma migrate reset`
- Generate ulang client: `npx prisma generate`

## Rollback (Jika Diperlukan)

Jika terjadi masalah dan ingin rollback:

```bash
# Reset database (HATI-HATI: Akan menghapus semua data!)
npx prisma migrate reset

# Atau rollback ke migrasi sebelumnya
npx prisma migrate resolve --rolled-back [migration-name]
```

## Production Deployment

Untuk production, gunakan:

```bash
npx prisma migrate deploy
```

Perintah ini akan menerapkan semua pending migrations tanpa prompt interaktif.
