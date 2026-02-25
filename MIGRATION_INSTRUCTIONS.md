# Instruksi Migration Database

Setelah menambahkan model DeskripsiCapaian ke schema Prisma, jalankan perintah berikut untuk membuat dan menerapkan migration:

## 1. Generate Migration

```bash
npx prisma migrate dev --name add_deskripsi_capaian
```

Perintah ini akan:
- Membuat file migration baru di folder `prisma/migrations`
- Menerapkan migration ke database development
- Regenerate Prisma Client

## 2. Generate Prisma Client (jika diperlukan)

```bash
npx prisma generate
```

## 3. Untuk Production

Setelah deploy ke production, jalankan:

```bash
npx prisma migrate deploy
```

## Struktur Tabel yang Ditambahkan

Tabel `deskripsi_capaian` dengan kolom:
- `id` (UUID) - Primary key
- `siswaId` (UUID) - Foreign key ke users
- `mataKuliahId` (UUID) - Foreign key ke mata_kuliah
- `guruId` (UUID) - Foreign key ke users
- `deskripsi` (Text) - Isi deskripsi capaian
- `createdAt` (DateTime) - Timestamp pembuatan
- `updatedAt` (DateTime) - Timestamp update terakhir

Constraint:
- Unique constraint pada kombinasi (siswaId, mataKuliahId, guruId)
- Cascade delete pada semua foreign keys
