'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ParentHeader from '../components/ParentHeader';

interface GradeData {
  id: string;
  jenisAsesmen: 'FORMATIF' | 'KOMPETENSI' | 'PORTOFOLIO';
  nilai: number;
  keterangan: string | null;
  createdAt: string;
  dwiWulanId: string | null;
  dwiWulan: {
    dwiWulanKe: number;
    nama: string;
  } | null;
  mataKuliah: {
    nama: string;
    code: string | null;
    sks: number | null;
  };
  guru: {
    profile_staff: {
      namaLengkap: string | null;
      gelarDepan: string | null;
      gelarBelakang: string | null;
    } | null;
  } | null;
}

interface CourseGrade {
  courseName: string;
  courseCode: string;
  sks: number;
  averageGrade: number;
  letterGrade: string;
  assessmentCount: number;
  dwiWulanInfo: string;
}

export default function ParentTranscriptPage() {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [grades, setGrades] = useState<GradeData[]>([]);
  const [courseGrades, setCourseGrades] = useState<CourseGrade[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalSKS, setTotalSKS] = useState(0);
  const [ipk, setIPK] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const nim = sessionStorage.getItem('parent_nim');
    const token = sessionStorage.getItem('parent_token');

    if (!nim || !token) {
      router.push('/parent/login');
      return;
    }

    fetchGrades(nim, token);
  }, [isHydrated, router]);

  const fetchGrades = async (nim: string, token: string) => {
    try {
      const res = await fetch(`/api/parent/transcript?nim=${nim}&token=${token}`);
      if (res.ok) {
        const data = await res.json();
        setGrades(data.data);
        processTranscript(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch grades:', error);
    } finally {
      setLoading(false);
    }
  };

  const getLetterGrade = (nilai: number): string => {
    if (nilai >= 85) return 'A';
    if (nilai >= 70) return 'B';
    if (nilai >= 60) return 'C';
    if (nilai >= 50) return 'D';
    return 'E';
  };

  const getGradePoint = (grade: string): number => {
    switch (grade) {
      case 'A': return 4.0;
      case 'B': return 3.0;
      case 'C': return 2.0;
      case 'D': return 1.0;
      case 'E': return 0.0;
      default: return 0.0;
    }
  };

  const getGradeColor = (grade: string): string => {
    switch (grade) {
      case 'A': return 'bg-green-600';
      case 'B': return 'bg-blue-600';
      case 'C': return 'bg-yellow-600';
      case 'D': return 'bg-orange-600';
      case 'E': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  const processTranscript = (gradesData: GradeData[]) => {
    const courseMap = new Map<string, { grades: number[], sks: number, code: string, dwiWulans: Set<string> }>();

    gradesData.forEach(grade => {
      const courseName = grade.mataKuliah.nama;
      if (!courseMap.has(courseName)) {
        courseMap.set(courseName, {
          grades: [],
          sks: grade.mataKuliah.sks || 0,
          code: grade.mataKuliah.code || '-',
          dwiWulans: new Set()
        });
      }
      courseMap.get(courseName)!.grades.push(grade.nilai);
      if (grade.dwiWulan) {
        courseMap.get(courseName)!.dwiWulans.add(`DW${grade.dwiWulan.dwiWulanKe}`);
      }
    });

    const processed: CourseGrade[] = [];
    let totalWeightedGradePoint = 0;
    let totalSKSCount = 0;

    courseMap.forEach((value, courseName) => {
      const avgGrade = value.grades.reduce((a, b) => a + b, 0) / value.grades.length;
      const dwiWulanInfo = Array.from(value.dwiWulans).sort().join(', ') || '-';
      const letterGrade = getLetterGrade(avgGrade);
      const gradePoint = getGradePoint(letterGrade);
      
      processed.push({
        courseName,
        courseCode: value.code,
        sks: value.sks,
        averageGrade: Math.round(avgGrade * 100) / 100,
        letterGrade,
        assessmentCount: value.grades.length,
        dwiWulanInfo
      });

      totalWeightedGradePoint += gradePoint * value.sks;
      totalSKSCount += value.sks;
    });

    setCourseGrades(processed);
    setTotalSKS(totalSKSCount);
    setIPK(totalSKSCount > 0 ? Math.round((totalWeightedGradePoint / totalSKSCount) * 100) / 100 : 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <ParentHeader />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="backdrop-blur-sm bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-center shadow-xl border border-white/20 transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-center gap-2 text-blue-100 text-sm mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Total Mata Kuliah
            </div>
            <p className="text-5xl font-bold text-white">{courseGrades.length}</p>
          </div>
          <div className="backdrop-blur-sm bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-center shadow-xl border border-white/20 transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-center gap-2 text-green-100 text-sm mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Total SKS
            </div>
            <p className="text-5xl font-bold text-white">{totalSKS}</p>
          </div>
          <div className="backdrop-blur-sm bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-center shadow-xl border border-white/20 transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-center gap-2 text-purple-100 text-sm mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              IPK
            </div>
            <p className="text-5xl font-bold text-white">{ipk.toFixed(2)}</p>
          </div>
        </div>

        {/* Transcript Table */}
        <div className="backdrop-blur-sm bg-white/90 rounded-xl shadow-2xl overflow-hidden border border-white/20">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-8 px-8">
            <h2 className="text-3xl font-bold text-center text-white flex items-center justify-center gap-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Transkrip Nilai
            </h2>
          </div>

          <div className="p-8">
            {courseGrades.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-600 text-lg">Belum ada data transkrip</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-center py-4 px-4 text-gray-700 font-semibold w-12">No</th>
                      <th className="text-left py-4 px-4 text-gray-700 font-semibold w-24">Kode</th>
                      <th className="text-left py-4 px-4 text-gray-700 font-semibold">Mata Kuliah</th>
                      <th className="text-center py-4 px-4 text-gray-700 font-semibold w-32">Period</th>
                      <th className="text-center py-4 px-4 text-gray-700 font-semibold w-16">SKS</th>
                      <th className="text-center py-4 px-4 text-gray-700 font-semibold w-32">Nilai</th>
                      <th className="text-center py-4 px-4 text-gray-700 font-semibold w-24">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courseGrades.map((course, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors">
                        <td className="py-4 px-4 text-center text-gray-600">{index + 1}</td>
                        <td className="py-4 px-4 text-gray-700 font-mono">{course.courseCode}</td>
                        <td className="py-4 px-4 text-gray-900 font-medium">{course.courseName}</td>
                        <td className="py-4 px-4 text-center">
                          <span className="text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                            {course.dwiWulanInfo}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center text-gray-700 font-semibold">{course.sks}</td>
                        <td className="py-4 px-4 text-center">
                          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold text-lg shadow-md">
                            {course.averageGrade}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className={`inline-block px-4 py-2 ${getGradeColor(course.letterGrade)} text-white rounded-lg font-bold text-lg shadow-md`}>
                            {course.letterGrade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-gray-300 bg-gradient-to-r from-blue-50 to-purple-50">
                      <td colSpan={4} className="py-4 px-4 text-right text-gray-900 font-bold text-lg">Total:</td>
                      <td className="py-4 px-4 text-center text-gray-900 font-bold text-lg">{totalSKS}</td>
                      <td colSpan={2} className="py-4 px-4 text-center">
                        <span className="inline-block px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-bold text-xl shadow-lg">
                          IPK: {ipk.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
