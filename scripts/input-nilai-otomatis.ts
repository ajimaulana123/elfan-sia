/**
 * Script untuk input nilai otomatis, deskripsi capaian, dan catatan guru
 * Mata Kuliah: Desain Kreatif Digital 1
 * 
 * Cara penggunaan:
 * 1. Pastikan server berjalan
 * 2. Update BASE_URL sesuai dengan URL server Anda
 * 3. Update GURU_ID dengan ID guru yang mengajar
 * 4. Update MATA_KULIAH_ID dengan ID mata kuliah
 * 5. Jalankan: npx ts-node scripts/input-nilai-otomatis.ts
 */

interface MahasiswaData {
  nim: string;
  nama: string;
  lk_pr: string;
  kkm: number;
  formatif: number;
  kompetensi: number;
  portofolio: number;
  deskripsi: string;
  catatan: string;
}

// Konfigurasi
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const GURU_ID = process.env.GURU_ID || 'guru-id-here';
const MATA_KULIAH_ID = process.env.MATA_KULIAH_ID || 'mata-kuliah-id-here';
const AUTH_TOKEN = process.env.AUTH_TOKEN || 'your-auth-token';

// Data mahasiswa dari tabel
const mahasiswaData: MahasiswaData[] = [
  {
    nim: '25.15.00214',
    nama: 'Abdullah Revo Al-Haris',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 75,
    deskripsi: 'Kurang fokus saat mempelajari pembelajaran',
    catatan: 'lebih fokus dan memperbaiki saat pelajaran.'
  },
  {
    nim: '25.15.00215',
    nama: 'Andi Indra Praseya.',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 73.333,
    portofolio: 77.5,
    deskripsi: 'Kreativitas dan kemampuan tinggi. Daya tangkap baik namun keserusan belum tuntas konsistensi',
    catatan: 'Lebih serius dalam menerjakan tugas, dimaksimalkan sebaik mungkin.'
  },
  {
    nim: '25.15.00216',
    nama: 'Dzaky Rabbani',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 0,
    portofolio: 75,
    deskripsi: 'Kemeuan untuk belajar kurang dan mudah menyerah.',
    catatan: 'Lebih aktif saat pembelajaran dan memperbaiki dengan baik. Perlu di tingkatkan rasa tanggung jawab.'
  },
  {
    nim: '25.15.00217',
    nama: 'Haisbi Bezgy Nur',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 81.667,
    portofolio: 80,
    deskripsi: 'Dapat memahami pembelajaran dengan baik.',
    catatan: 'Pertahankan dan tingkatkan.'
  },
  {
    nim: '25.15.00218',
    nama: 'Ifadus Syahidin F.H. El Mauduy',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 88,
    deskripsi: 'Rasa tanggung jawab tinggi. Mencoba sebaik mungkin dalam pembelajaran',
    catatan: 'Perbanyak eksplorasi mandiri.'
  },
  {
    nim: '25.15.00219',
    nama: 'Moh. Musa Kholief S.',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 0,
    portofolio: 75,
    deskripsi: 'Pemahaman Kurang. Namun rasa ingin bisa tinggi.',
    catatan: 'Pemahaman Kurang. Namun rasa ingin bisa tinggi.'
  },
  {
    nim: '25.15.00220',
    nama: 'Moh. Nauval Alaudin',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 60,
    kompetensi: 75,
    portofolio: 82.5,
    deskripsi: 'Pemahaman baik dan cepat',
    catatan: 'Jangan berhenti! Belajar'
  },
  {
    nim: '25.15.00221',
    nama: 'Moh. Salman Alfariyi',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 77.5,
    portofolio: 75,
    deskripsi: 'Pemahaman Baik, tanggung jawab dan rasa ingin tahu tinggi.',
    catatan: 'Perbanyak latihan dan eksplorasi mandiri.'
  },
  {
    nim: '25.15.00222',
    nama: 'Muh. Fikri Arsyad',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 73.333,
    portofolio: 75,
    deskripsi: 'Rasa ingin tahu tinggi namun kurang fokus saat menyimak pelajaran.',
    catatan: 'Lebih fokus dan memperbaiki saat pelajaran.'
  },
  {
    nim: '25.15.00223',
    nama: 'Muh. Ranaulfal Fairi',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 0,
    portofolio: 0,
    deskripsi: '',
    catatan: ''
  },
  {
    nim: '25.15.00224',
    nama: 'Sayid Naabih Nkiyaffa',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 60,
    kompetensi: 78.333,
    portofolio: 60,
    deskripsi: 'Kreativitas Tinggi. Pemahaman Baik',
    catatan: 'Pertahankan dan tingkatkan.'
  },
  {
    nim: '25.15.00225',
    nama: 'Aika Gazella Putri Istimaz',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 80,
    portofolio: 80,
    deskripsi: 'Keserusan dalam belajar tinggi. Idealisme tinggi.',
    catatan: 'Pertahankan dan tingkatkan.'
  },
  {
    nim: '25.15.00226',
    nama: 'Najwa Aulia Sassykirana',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 60,
    deskripsi: 'Dapat memahami pembelajaran dengan baik',
    catatan: 'Perbanyak latihan dan eksplorasi mandiri.'
  },
  {
    nim: '25.15.00227',
    nama: 'Nilna Armina',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 76.667,
    portofolio: 79,
    deskripsi: 'Dapat memahami pembelajaran dengan baik',
    catatan: 'Perbanyak latihan dan eksplorasi mandiri.'
  },
  {
    nim: '25.15.00228',
    nama: 'Nusaiba Zakiyah',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 73.333,
    portofolio: 76.5,
    deskripsi: 'Dapat memahami pembelajaran dengan baik',
    catatan: 'Perbanyak latihan dan eksplorasi mandiri.'
  },
  {
    nim: '25.15.00229',
    nama: 'Rif\'ah Syamilah',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 80,
    deskripsi: 'Dapat memahami pembelajaran dengan baik',
    catatan: 'Perbanyak latihan dan eksplorasi mandiri.'
  }
];

// Fungsi untuk menghitung nilai akhir
function hitungNilaiAkhir(formatif: number, kompetensi: number, portofolio: number): number {
  return (formatif + kompetensi + portofolio) / 3;
}

// Fungsi untuk membuat request
async function makeRequest(endpoint: string, method: string, data: any): Promise<any> {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AUTH_TOKEN}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`${response.status}: ${error.message || error.error}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error pada ${endpoint}:`, error instanceof Error ? error.message : String(error));
    throw error;
  }
}

// Fungsi utama untuk input data
async function inputDataMahasiswa(): Promise<void> {
  console.log('🚀 Memulai input data nilai, deskripsi capaian, dan catatan guru...\n');

  let successCount = 0;
  let errorCount = 0;

  for (const mahasiswa of mahasiswaData) {
    try {
      console.log(`📝 Memproses: ${mahasiswa.nama} (${mahasiswa.nim})`);

      // 1. Input Nilai Formatif
      if (mahasiswa.formatif > 0) {
        await makeRequest('/api/nilai/create', 'POST', {
          siswaId: mahasiswa.nim,
          mataKuliahId: MATA_KULIAH_ID,
          jenisAsesmen: 'FORMATIF',
          nilai: mahasiswa.formatif,
          keterangan: 'Nilai formatif',
        });
        console.log(`  ✓ Nilai Formatif: ${mahasiswa.formatif}`);
      }

      // 2. Input Nilai Kompetensi
      if (mahasiswa.kompetensi > 0) {
        await makeRequest('/api/nilai/create', 'POST', {
          siswaId: mahasiswa.nim,
          mataKuliahId: MATA_KULIAH_ID,
          jenisAsesmen: 'KOMPETENSI',
          nilai: mahasiswa.kompetensi,
          keterangan: 'Nilai kompetensi',
        });
        console.log(`  ✓ Nilai Kompetensi: ${mahasiswa.kompetensi}`);
      }

      // 3. Input Nilai Portofolio
      if (mahasiswa.portofolio > 0) {
        await makeRequest('/api/nilai/create', 'POST', {
          siswaId: mahasiswa.nim,
          mataKuliahId: MATA_KULIAH_ID,
          jenisAsesmen: 'PORTOFOLIO',
          nilai: mahasiswa.portofolio,
          keterangan: 'Nilai portofolio',
        });
        console.log(`  ✓ Nilai Portofolio: ${mahasiswa.portofolio}`);
      }

      // 4. Input Deskripsi Capaian
      if (mahasiswa.deskripsi) {
        await makeRequest('/api/deskripsi-capaian/create', 'POST', {
          siswaId: mahasiswa.nim,
          mataKuliahId: MATA_KULIAH_ID,
          deskripsi: mahasiswa.deskripsi,
        });
        console.log(`  ✓ Deskripsi Capaian: ${mahasiswa.deskripsi.substring(0, 50)}...`);
      }

      // 5. Input Catatan Guru
      if (mahasiswa.catatan) {
        await makeRequest('/api/catatan-wali/create', 'POST', {
          siswaId: mahasiswa.nim,
          kategori: 'AKADEMIK',
          judul: `Catatan Guru - ${mahasiswa.nama}`,
          isi: mahasiswa.catatan,
          isPublic: true,
        });
        console.log(`  ✓ Catatan Guru: ${mahasiswa.catatan.substring(0, 50)}...`);
      }

      const nilaiAkhir = hitungNilaiAkhir(mahasiswa.formatif, mahasiswa.kompetensi, mahasiswa.portofolio);
      console.log(`  📊 Nilai Akhir: ${nilaiAkhir.toFixed(2)}\n`);

      successCount++;
    } catch (error) {
      console.error(`  ❌ Error: ${error instanceof Error ? error.message : String(error)}\n`);
      errorCount++;
    }
  }

  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 RINGKASAN INPUT DATA');
  console.log('='.repeat(60));
  console.log(`✓ Berhasil: ${successCount} mahasiswa`);
  console.log(`✗ Gagal: ${errorCount} mahasiswa`);
  console.log(`📈 Total: ${mahasiswaData.length} mahasiswa`);
  console.log('='.repeat(60));
}

// Jalankan script
inputDataMahasiswa().catch(console.error);
