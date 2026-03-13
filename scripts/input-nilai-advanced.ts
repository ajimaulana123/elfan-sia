/**
 * Script Advanced untuk input nilai otomatis dengan retry logic dan error handling
 * Mata Kuliah: Desain Kreatif Digital 1
 * 
 * Fitur:
 * - Retry logic dengan exponential backoff
 * - Detailed error logging
 * - Progress tracking
 * - CSV export hasil
 * 
 * Cara penggunaan:
 * npx ts-node scripts/input-nilai-advanced.ts
 */

import {
  MahasiswaData,
  hitungNilaiAkhir,
  hitungGrade,
  validasiNilai,
  formatLog,
  retryWithBackoff,
  parseEnv,
  generateSummary,
  exportToCSV,
} from './input-nilai-helper';

// Data mahasiswa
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

interface ApiResponse {
  success: boolean;
  message?: string;
  error?: string;
}

class InputNilaiManager {
  private baseUrl: string;
  private guruId: string;
  private mataKuliahId: string;
  private authToken: string;
  private successCount = 0;
  private errorCount = 0;
  private startTime = 0;

  constructor(baseUrl: string, guruId: string, mataKuliahId: string, authToken: string) {
    this.baseUrl = baseUrl;
    this.guruId = guruId;
    this.mataKuliahId = mataKuliahId;
    this.authToken = authToken;
  }

  private async makeRequest(endpoint: string, method: string, data: any): Promise<any> {
    return retryWithBackoff(async () => {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.authToken}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`${response.status}: ${error.message || error.error}`);
      }

      return await response.json();
    }, 3, 1000);
  }

  async inputNilai(siswaId: string, jenisAsesmen: string, nilai: number): Promise<boolean> {
    try {
      if (!validasiNilai(nilai)) {
        console.log(formatLog(`Nilai ${jenisAsesmen} tidak valid: ${nilai}`, 'warning'));
        return false;
      }

      await this.makeRequest('/api/nilai/create', 'POST', {
        siswaId,
        mataKuliahId: this.mataKuliahId,
        jenisAsesmen,
        nilai,
        keterangan: `Nilai ${jenisAsesmen}`,
      });

      console.log(formatLog(`Nilai ${jenisAsesmen}: ${nilai}`, 'success'));
      return true;
    } catch (error) {
      console.log(formatLog(`Error input nilai ${jenisAsesmen}: ${error instanceof Error ? error.message : String(error)}`, 'error'));
      return false;
    }
  }

  async inputDeskripsiCapaian(siswaId: string, deskripsi: string): Promise<boolean> {
    try {
      if (!deskripsi) {
        return true; // Skip jika kosong
      }

      await this.makeRequest('/api/deskripsi-capaian/create', 'POST', {
        siswaId,
        mataKuliahId: this.mataKuliahId,
        deskripsi,
      });

      console.log(formatLog(`Deskripsi Capaian: ${deskripsi.substring(0, 40)}...`, 'success'));
      return true;
    } catch (error) {
      console.log(formatLog(`Error input deskripsi: ${error instanceof Error ? error.message : String(error)}`, 'error'));
      return false;
    }
  }

  async inputCatatanGuru(siswaId: string, nama: string, catatan: string): Promise<boolean> {
    try {
      if (!catatan) {
        return true; // Skip jika kosong
      }

      await this.makeRequest('/api/catatan-wali/create', 'POST', {
        siswaId,
        kategori: 'AKADEMIK',
        judul: `Catatan Guru - ${nama}`,
        isi: catatan,
        isPublic: true,
      });

      console.log(formatLog(`Catatan Guru: ${catatan.substring(0, 40)}...`, 'success'));
      return true;
    } catch (error) {
      console.log(formatLog(`Error input catatan: ${error instanceof Error ? error.message : String(error)}`, 'error'));
      return false;
    }
  }

  async processMahasiswa(mahasiswa: MahasiswaData): Promise<boolean> {
    console.log(`\n📝 Memproses: ${mahasiswa.nama} (${mahasiswa.nim})`);

    let success = true;

    // Input nilai
    if (mahasiswa.formatif > 0) {
      success = (await this.inputNilai(mahasiswa.nim, 'FORMATIF', mahasiswa.formatif)) && success;
    }

    if (mahasiswa.kompetensi > 0) {
      success = (await this.inputNilai(mahasiswa.nim, 'KOMPETENSI', mahasiswa.kompetensi)) && success;
    }

    if (mahasiswa.portofolio > 0) {
      success = (await this.inputNilai(mahasiswa.nim, 'PORTOFOLIO', mahasiswa.portofolio)) && success;
    }

    // Input deskripsi dan catatan
    success = (await this.inputDeskripsiCapaian(mahasiswa.nim, mahasiswa.deskripsi)) && success;
    success = (await this.inputCatatanGuru(mahasiswa.nim, mahasiswa.nama, mahasiswa.catatan)) && success;

    // Hitung nilai akhir
    const nilaiAkhir = hitungNilaiAkhir(mahasiswa.formatif, mahasiswa.kompetensi, mahasiswa.portofolio);
    const grade = hitungGrade(nilaiAkhir);
    console.log(formatLog(`Nilai Akhir: ${nilaiAkhir.toFixed(2)} (${grade})`, 'info'));

    return success;
  }

  async run(): Promise<void> {
    console.log('🚀 Memulai input data nilai, deskripsi capaian, dan catatan guru...\n');
    this.startTime = Date.now();

    for (const mahasiswa of mahasiswaData) {
      try {
        const success = await this.processMahasiswa(mahasiswa);
        if (success) {
          this.successCount++;
        } else {
          this.errorCount++;
        }
      } catch (error) {
        console.log(formatLog(`Fatal error: ${error instanceof Error ? error.message : String(error)}`, 'error'));
        this.errorCount++;
      }
    }

    const duration = Date.now() - this.startTime;
    console.log(generateSummary(mahasiswaData.length, this.successCount, this.errorCount, duration));

    // Export CSV
    const csv = exportToCSV(mahasiswaData);
    console.log('\n📊 Data CSV (untuk import ke spreadsheet):');
    console.log(csv);
  }
}

// Main execution
async function main(): Promise<void> {
  try {
    const env = parseEnv();
    const manager = new InputNilaiManager(env.baseUrl, env.guruId, env.mataKuliahId, env.authToken);
    await manager.run();
  } catch (error) {
    console.error(formatLog(`Fatal error: ${error instanceof Error ? error.message : String(error)}`, 'error'));
    process.exit(1);
  }
}

main();
