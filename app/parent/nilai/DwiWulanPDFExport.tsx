'use client';

import { useState } from 'react';
import { generateSimpleDwiWulanPDF } from '@/lib/pdf-export-simple';
import KHSPreview from './KHSPreview';

interface DwiWulanPDFExportProps {
  studentName: string;
  studentNIM: string;
  studentTTL: string;
  selectedDwiWulanId: string;
  selectedDwiWulanName: string;
  selectedDwiWulanKe: number;
  courseGrades: any[];
}

export default function DwiWulanPDFExport({ 
  studentName, 
  studentNIM,
  studentTTL,
  selectedDwiWulanId,
  selectedDwiWulanName,
  selectedDwiWulanKe,
  courseGrades
}: DwiWulanPDFExportProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getLetterGrade = (nilai: number): string => {
    if (nilai >= 85) return 'A';
    if (nilai >= 70) return 'B';
    if (nilai >= 60) return 'C';
    if (nilai >= 50) return 'D';
    return 'E';
  };

  const getGradeDescription = (letterGrade: string): string => {
    switch (letterGrade) {
      case 'A': return 'Istimewa';
      case 'B': return 'Baik';
      case 'C': return 'Cukup';
      case 'D': return 'Kurang';
      case 'E': return 'Sangat Kurang';
      default: return 'Tidak Diketahui';
    }
  };

  const handleExportPDF = async () => {
    if (!selectedDwiWulanId) {
      setError('Pilih Dwi Wulan terlebih dahulu');
      return;
    }

    setIsGenerating(true);
    setError(null);
    try {
      // Prepare student info
      const studentInfo = {
        nama: studentName,
        nim: studentNIM,
        ttl: studentTTL,
      };

      // Convert course grades to course data format
      const courses = courseGrades.map((course, index) => {
        const roundedGrade = Math.round(course.averageGrade);
        const letterGrade = getLetterGrade(roundedGrade);
        const gradeDesc = getGradeDescription(letterGrade);
        
        return {
          no: index + 1,
          materi: course.courseName,
          kkm: 70,
          nilai: roundedGrade,
          keterangan: `Grade ${letterGrade} (${gradeDesc})`,
        };
      });

      // Generate PDF
      const doc = generateSimpleDwiWulanPDF(
        studentInfo,
        selectedDwiWulanName,
        courses
      );

      // Download PDF
      doc.save(`KHS_${studentNIM}_${selectedDwiWulanName.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`);
    } catch (err) {
      console.error('Error generating PDF:', err);
      setError(err instanceof Error ? err.message : 'Gagal membuat PDF. Silakan coba lagi.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (!selectedDwiWulanId) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      {error && (
        <div className="text-red-200 text-sm bg-red-900/30 p-2 rounded">
          {error}
        </div>
      )}
      <KHSPreview 
        studentName={studentName}
        studentNIM={studentNIM}
        studentTTL={studentTTL}
        dwiWulanName={selectedDwiWulanName}
        courses={courseGrades.map((course, index) => {
          const roundedGrade = Math.round(course.averageGrade);
          const letterGrade = getLetterGrade(roundedGrade);
          const gradeDesc = getGradeDescription(letterGrade);
          
          return {
            no: index + 1,
            materi: course.courseName,
            kkm: 70,
            nilai: roundedGrade,
            keterangan: `Grade ${letterGrade} (${gradeDesc})`,
          };
        })}
      />
      <button
        onClick={handleExportPDF}
        disabled={isGenerating}
        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8m0 8l-9-2m9 2l9-2m-9-8l9 2m-9-2l-9 2m9-2v8m0-8l-9-2m9 2l9-2" />
        </svg>
        {isGenerating ? 'Membuat PDF...' : 'Export ke PDF'}
      </button>
    </div>
  );
}
