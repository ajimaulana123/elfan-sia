/**
 * Helper functions untuk script input nilai otomatis
 */

export interface MahasiswaData {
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

export interface NilaiInput {
  siswaId: string;
  mataKuliahId: string;
  jenisAsesmen: 'FORMATIF' | 'KOMPETENSI' | 'PORTOFOLIO';
  nilai: number;
  keterangan?: string;
}

export interface DeskripsiCapaianInput {
  siswaId: string;
  mataKuliahId: string;
  deskripsi: string;
}

export interface CatatanGuruInput {
  siswaId: string;
  kategori: string;
  judul: string;
  isi: string;
  isPublic?: boolean;
  tahunAjaran?: string;
  semester?: string;
}

/**
 * Menghitung nilai akhir dari tiga komponen penilaian
 */
export function hitungNilaiAkhir(
  formatif: number,
  kompetensi: number,
  portofolio: number
): number {
  const total = formatif + kompetensi + portofolio;
  return total / 3;
}

/**
 * Menghitung grade berdasarkan nilai akhir
 */
export function hitungGrade(nilai: number): string {
  if (nilai >= 85) return 'A';
  if (nilai >= 75) return 'B';
  if (nilai >= 65) return 'C';
  if (nilai >= 55) return 'D';
  return 'E';
}

/**
 * Validasi nilai
 */
export function validasiNilai(nilai: number): boolean {
  return typeof nilai === 'number' && nilai >= 0 && nilai <= 100;
}

/**
 * Validasi jenis asesmen
 */
export function validasiJenisAsesmen(jenis: string): boolean {
  return ['FORMATIF', 'KOMPETENSI', 'PORTOFOLIO'].includes(jenis);
}

/**
 * Format output untuk logging
 */
export function formatLog(message: string, type: 'info' | 'success' | 'error' | 'warning' = 'info'): string {
  const icons = {
    info: 'ℹ️',
    success: '✓',
    error: '❌',
    warning: '⚠️',
  };
  return `${icons[type]} ${message}`;
}

/**
 * Delay untuk rate limiting
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry logic untuk API calls
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  initialDelay: number = 1000
): Promise<T> {
  let lastError: Error | null = null;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (i < maxRetries - 1) {
        const delayMs = initialDelay * Math.pow(2, i);
        console.log(`Retry ${i + 1}/${maxRetries} setelah ${delayMs}ms...`);
        await delay(delayMs);
      }
    }
  }

  throw lastError || new Error('Max retries exceeded');
}

/**
 * Parse environment variables dengan validasi
 */
export function parseEnv(): {
  baseUrl: string;
  guruId: string;
  mataKuliahId: string;
  authToken: string;
} {
  const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
  const guruId = process.env.GURU_ID;
  const mataKuliahId = process.env.MATA_KULIAH_ID;
  const authToken = process.env.AUTH_TOKEN;

  if (!guruId) {
    throw new Error('GURU_ID environment variable tidak ditemukan');
  }

  if (!mataKuliahId) {
    throw new Error('MATA_KULIAH_ID environment variable tidak ditemukan');
  }

  if (!authToken) {
    throw new Error('AUTH_TOKEN environment variable tidak ditemukan');
  }

  return {
    baseUrl,
    guruId,
    mataKuliahId,
    authToken,
  };
}

/**
 * Generate summary report
 */
export function generateSummary(
  total: number,
  success: number,
  failed: number,
  duration: number
): string {
  const successRate = ((success / total) * 100).toFixed(2);
  const durationSeconds = (duration / 1000).toFixed(2);

  return `
${'='.repeat(60)}
📊 RINGKASAN INPUT DATA
${'='.repeat(60)}
✓ Berhasil: ${success} mahasiswa
✗ Gagal: ${failed} mahasiswa
📈 Total: ${total} mahasiswa
📈 Tingkat Keberhasilan: ${successRate}%
⏱️ Durasi: ${durationSeconds}s
${'='.repeat(60)}
  `;
}

/**
 * Export data ke CSV format
 */
export function exportToCSV(data: MahasiswaData[]): string {
  const headers = ['NIM', 'Nama', 'Formatif', 'Kompetensi', 'Portofolio', 'Nilai Akhir', 'Grade'];
  const rows = data.map(m => [
    m.nim,
    m.nama,
    m.formatif,
    m.kompetensi,
    m.portofolio,
    hitungNilaiAkhir(m.formatif, m.kompetensi, m.portofolio).toFixed(2),
    hitungGrade(hitungNilaiAkhir(m.formatif, m.kompetensi, m.portofolio)),
  ]);

  const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
  return csv;
}
