'use client';

import { useState } from 'react';
import { generateDwiWulanPDF, groupAttendanceByMonth } from '@/lib/pdf-export';

interface CourseGrade {
  courseName: string;
  courseCode: string;
  sks: number;
  averageGrade: number;
  letterGrade: string;
  assessmentCount: number;
  dwiWulanInfo: string;
  dwiWulanId: string | null;
}

interface DwiWulanGroup {
  dwiWulanId: string;
  dwiWulanKe: number;
  dwiWulanName: string;
  courses: CourseGrade[];
}

interface KHSPDFExportProps {
  studentName: string;
  studentNIM: string;
  courseGrades: CourseGrade[];
  dwiWulanGroups: DwiWulanGroup[];
}

export default function KHSPDFExport({ 
  studentName, 
  studentNIM, 
  courseGrades,
  dwiWulanGroups 
}: KHSPDFExportProps) {
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExportPDF = async (dwiWulanId: string, dwiWulanName: string, dwiWulanKe: number) => {
    setIsGenerating(dwiWulanId);
    setError(null);
    try {
      // Get credentials from session storage
      const nim = sessionStorage.getItem('parent_nim');
      const token = sessionStorage.getItem('parent_token');

      if (!nim || !token) {
        setError('Session expired. Please login again.');
        return;
      }

      // Fetch KHS data for specific Dwi Wulan
      const response = await fetch(`/api/parent/khs-data?nim=${nim}&token=${token}&dwiWulanId=${dwiWulanId}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch KHS data');
      }

      const { data } = await response.json();
      const { student, grades, catatanGuru, presensi, penilaianDosenWali } = data;

      // Prepare student info
      const studentInfo = {
        nama: student.namaLengkap || studentName,
        nim: student.nim || studentNIM,
        tempatLahir: student.tempatLahir || 'Tidak diketahui',
        tanggalLahir: student.tanggalLahir || new Date().toISOString(),
      };

      // Convert grades to course data format
      const courses = grades.map((grade: any, index: number) => ({
        no: index + 1,
        materi: grade.mata_kuliah.nama,
        kkm: 70,
        nilai: Math.round(grade.nilai),
        keterangan: `${grade.jenisAsesmen}`,
      }));

      // Prepare aspek penilaian (character assessment)
      const aspekPenilaian = [
        { no: 1, aspek: 'Kemandirian', nilai: 'A' },
        { no: 2, aspek: 'Tanggung Jawab', nilai: 'A' },
        { no: 3, aspek: 'Komunikasi', nilai: 'A' },
        { no: 4, aspek: 'Berpikir Kritis', nilai: 'A' },
        { no: 5, aspek: 'Keberanian', nilai: 'A' },
        { no: 6, aspek: 'Kedisiplinan', nilai: 'B' },
        { no: 7, aspek: 'Adaptasi', nilai: 'A' },
        { no: 8, aspek: 'Pemecahan Masalah', nilai: 'B' },
        { no: 9, aspek: 'Inisiatif', nilai: 'B' },
        { no: 10, aspek: 'Kolaborasi', nilai: 'A' }
      ];

      // Group attendance by month
      const keaktifan = groupAttendanceByMonth(presensi);

      // Prepare aspek adab (character/ethics aspects)
      const aspekAdab = penilaianDosenWali.length > 0 
        ? penilaianDosenWali.map((item: any, index: number) => ({
            no: index + 1,
            aspek: item.aspek || 'Aspek Adab',
            nilai: item.nilai || 'A',
            deskripsi: item.deskripsi || '',
          }))
        : [
            {
              no: 1,
              aspek: 'Adab Kepada Allah & Rasul-Nya',
              nilai: 'A',
              deskripsi: '• Tergerak secara mandiri untuk memenuhi hak-hak Allah\n• Aktif berjamaah di masjid\n• Sangat aktif melaksanakan sholat sunnah'
            },
            {
              no: 2,
              aspek: 'Adab Kepada Ilmu & Guru',
              nilai: 'A',
              deskripsi: '• Sangat aktif dan antusias mengikuti pembelajaran di kelas'
            },
            {
              no: 3,
              aspek: 'Adab Kepada Lingkungan',
              nilai: 'B',
              deskripsi: '• Sangat menghormati dan patuh kepada guru\n• Pedulian dengan kondisi lingkungan walau terkadang masih perlu diingatkan'
            }
          ];

      // Generate PDF
      const doc = generateDwiWulanPDF(
        studentInfo,
        dwiWulanName,
        dwiWulanKe,
        courses,
        aspekPenilaian,
        keaktifan,
        aspekAdab,
        catatanGuru
      );

      // Download PDF
      doc.save(`KHS_${studentNIM}_${dwiWulanName.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`);
    } catch (err) {
      console.error('Error generating PDF:', err);
      setError(err instanceof Error ? err.message : 'Gagal membuat PDF. Silakan coba lagi.');
    } finally {
      setIsGenerating(null);
    }
  };

  if (dwiWulanGroups.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      {error && (
        <div className="text-red-200 text-sm bg-red-900/30 p-2 rounded">
          {error}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {dwiWulanGroups.map((group) => (
          <button
            key={group.dwiWulanId}
            onClick={() => handleExportPDF(group.dwiWulanId, group.dwiWulanName, group.dwiWulanKe)}
            disabled={isGenerating === group.dwiWulanId}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8m0 8l-9-2m9 2l9-2m-9-8l9 2m-9-2l-9 2m9-2v8m0-8l-9-2m9 2l9-2" />
            </svg>
            {isGenerating === group.dwiWulanId ? 'Membuat...' : `Export ${group.dwiWulanName}`}
          </button>
        ))}
      </div>
    </div>
  );
}
