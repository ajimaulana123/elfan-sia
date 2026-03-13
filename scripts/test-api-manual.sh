#!/bin/bash

# Script untuk testing API secara manual menggunakan curl
# Gunakan untuk verifikasi sebelum menjalankan script otomatis

# Konfigurasi
BASE_URL="http://localhost:3000"
AUTH_TOKEN="your-auth-token-here"
GURU_ID="your-guru-id-here"
MATA_KULIAH_ID="your-mata-kuliah-id-here"
SISWA_ID="25.15.00214"  # Abdullah Revo Al-Haris

echo "🧪 Testing API Input Nilai"
echo "================================"
echo "BASE_URL: $BASE_URL"
echo "GURU_ID: $GURU_ID"
echo "MATA_KULIAH_ID: $MATA_KULIAH_ID"
echo "SISWA_ID: $SISWA_ID"
echo "================================"
echo ""

# Test 1: Input Nilai Formatif
echo "📝 Test 1: Input Nilai Formatif"
curl -X POST "$BASE_URL/api/nilai/create" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $AUTH_TOKEN" \
  -d '{
    "siswaId": "'$SISWA_ID'",
    "mataKuliahId": "'$MATA_KULIAH_ID'",
    "jenisAsesmen": "FORMATIF",
    "nilai": 80,
    "keterangan": "Nilai formatif"
  }' | jq .
echo ""

# Test 2: Input Nilai Kompetensi
echo "📝 Test 2: Input Nilai Kompetensi"
curl -X POST "$BASE_URL/api/nilai/create" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $AUTH_TOKEN" \
  -d '{
    "siswaId": "'$SISWA_ID'",
    "mataKuliahId": "'$MATA_KULIAH_ID'",
    "jenisAsesmen": "KOMPETENSI",
    "nilai": 75,
    "keterangan": "Nilai kompetensi"
  }' | jq .
echo ""

# Test 3: Input Nilai Portofolio
echo "📝 Test 3: Input Nilai Portofolio"
curl -X POST "$BASE_URL/api/nilai/create" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $AUTH_TOKEN" \
  -d '{
    "siswaId": "'$SISWA_ID'",
    "mataKuliahId": "'$MATA_KULIAH_ID'",
    "jenisAsesmen": "PORTOFOLIO",
    "nilai": 75,
    "keterangan": "Nilai portofolio"
  }' | jq .
echo ""

# Test 4: Input Deskripsi Capaian
echo "📝 Test 4: Input Deskripsi Capaian"
curl -X POST "$BASE_URL/api/deskripsi-capaian/create" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $AUTH_TOKEN" \
  -d '{
    "siswaId": "'$SISWA_ID'",
    "mataKuliahId": "'$MATA_KULIAH_ID'",
    "deskripsi": "Kurang fokus saat mempelajari pembelajaran"
  }' | jq .
echo ""

# Test 5: Input Catatan Guru
echo "📝 Test 5: Input Catatan Guru"
curl -X POST "$BASE_URL/api/catatan-wali/create" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $AUTH_TOKEN" \
  -d '{
    "siswaId": "'$SISWA_ID'",
    "kategori": "AKADEMIK",
    "judul": "Catatan Guru - Abdullah Revo Al-Haris",
    "isi": "lebih fokus dan memperbaiki saat pelajaran.",
    "isPublic": true
  }' | jq .
echo ""

echo "✅ Testing selesai!"
echo ""
echo "Catatan:"
echo "- Pastikan AUTH_TOKEN valid dan belum expired"
echo "- Pastikan GURU_ID, MATA_KULIAH_ID, dan SISWA_ID benar"
echo "- Jika ada error, periksa response message"
echo "- Gunakan 'jq' untuk format JSON yang lebih rapi (install: apt-get install jq)"
