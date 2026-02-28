# Quick Migration Guide - Prisma DB Push

## Cara Tercepat (Development)

Jalankan command ini secara berurutan:

```bash
# 1. Push schema ke database (apply perubahan)
npx prisma db push

# 2. Generate Prisma Client (update TypeScript types)
npx prisma generate
```

## Atau Satu Command (db push sudah include generate)

```bash
npx prisma db push
```

> **Note:** `prisma db push` sudah otomatis menjalankan `prisma generate`, jadi Anda cukup jalankan satu command saja!

## Jika Ada Warning

Jika muncul warning tentang data loss atau perubahan breaking:

```bash
# Paksa push (hati-hati!)
npx prisma db push --accept-data-loss
```

## Verifikasi Setelah Push

Cek di Supabase SQL Editor:

```sql
-- Lihat struktur tabel profiles
\d profiles

-- Atau query ini
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'profiles'
ORDER BY ordinal_position;
```

## Troubleshooting

### Error: "Environment variable not found: DATABASE_URL"
Pastikan file `.env` ada dan berisi:
```
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
```

### Error: "Can't reach database server"
- Cek koneksi internet
- Pastikan DATABASE_URL benar
- Cek Supabase project masih aktif

### Error: "Column already exists"
Database sudah punya kolom tersebut, jalankan:
```bash
npx prisma db pull  # Sync schema dari database
npx prisma generate # Generate client
```

## Rollback (jika perlu)

Jika ada masalah, kembalikan schema.prisma ke versi sebelumnya, lalu:

```bash
npx prisma db push --accept-data-loss
```
