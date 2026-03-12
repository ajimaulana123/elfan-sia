'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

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
  const [grades, setGrades] = useState<GradeData[]>([]);
  const [courseGrades, setCourseGrades] = useState<CourseGrade[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalSKS, setTotalSKS] = useState(0);
  const [ipk, setIPK] = useState(0);

  useEffect(() => {
    const nim = sessionStorage.getItem('parent_nim');
    const token = sessionStorage.getItem('parent_token');

    if (!nim || !token) {
      router.push('/parent/login');
      return;
    }

    fetchGrades(nim, token);
  }, [router]);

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
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white py-6 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Elfan AI Academy" className="w-12 h-12" />
              <div>
                <h1 className="text-3xl font-bold tracking-wider">ELFAN AI ACADEMY</h1>
                <p className="text-sm text-gray-300">Parent Portal</p>
              </div>
            </div>
            <button
              onClick={() => {
                sessionStorage.clear();
                router.push('/parent/login');
              }}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md text-sm font-medium transition-colors"
            >
              Logout
            </button>
          </div>
          <nav className="flex gap-6 border-t border-slate-600 pt-4">
            <button 
              onClick={() => router.push('/parent/dashboard')}
              className="text-white hover:text-blue-300 transition-colors pb-2 hover:border-b-2 hover:border-blue-400"
            >
              Profil
            </button>
            <button 
              onClick={() => router.push('/parent/nilai')}
              className="text-white hover:text-blue-300 transition-colors pb-2 hover:border-b-2 hover:border-blue-400"
            >
              KHS
            </button>
            <button 
              onClick={() => router.push('/parent/presensi')}
              className="text-white hover:text-blue-300 transition-colors pb-2 hover:border-b-2 hover:border-blue-400"
            >
              Presensi
            </button>
            <button 
              onClick={() => router.push('/parent/transkrip')}
              className="text-white hover:text-blue-300 transition-colors pb-2 border-b-2 border-blue-400 font-semibold"
            >
              Transkrip
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-6 text-center shadow-xl">
            <p className="text-blue-300 text-sm mb-2">Total Mata Kuliah</p>
            <p className="text-4xl font-bold text-white">{courseGrades.length}</p>
          </div>
          <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-lg p-6 text-center shadow-xl">
            <p className="text-green-300 text-sm mb-2">Total SKS</p>
            <p className="text-4xl font-bold text-white">{totalSKS}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-lg p-6 text-center shadow-xl">
            <p className="text-purple-300 text-sm mb-2">IPK</p>
            <p className="text-4xl font-bold text-white">{ipk.toFixed(2)}</p>
          </div>
        </div>

        {/* Transcript Table */}
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <div className="bg-black py-6 px-8">
            <h2 className="text-3xl font-bold text-center text-blue-400">Transkrip Nilai</h2>
          </div>

          <div className="p-8">
            {courseGrades.length === 0 ? (
              <p className="text-center text-gray-400 py-8">Belum ada data transkrip</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-700">
                      <th className="text-center py-4 px-4 text-gray-300 font-semibold w-12">No</th>
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold w-24">Kode</th>
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold">Mata Kuliah</th>
                      <th className="text-center py-4 px-4 text-gray-300 font-semibold w-32">Period</th>
                      <th className="text-center py-4 px-4 text-gray-300 font-semibold w-16">SKS</th>
                      <th className="text-center py-4 px-4 text-gray-300 font-semibold w-32">Nilai</th>
                      <th className="text-center py-4 px-4 text-gray-300 font-semibold w-24">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courseGrades.map((course, index) => (
                      <tr key={index} className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
                        <td className="py-4 px-4 text-center text-gray-400">{index + 1}</td>
                        <td className="py-4 px-4 text-gray-400 font-mono">{course.courseCode}</td>
                        <td className="py-4 px-4 text-white font-medium">{course.courseName}</td>
                        <td className="py-4 px-4 text-center">
                          <span className="text-sm text-gray-400 bg-gray-700 px-3 py-1 rounded-full">
                            {course.dwiWulanInfo}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center text-gray-400">{course.sks}</td>
                        <td className="py-4 px-4 text-center">
                          <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-lg">
                            {course.averageGrade}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className={`inline-block px-4 py-2 ${getGradeColor(course.letterGrade)} text-white rounded-lg font-bold text-lg`}>
                            {course.letterGrade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-gray-600 bg-gray-750">
                      <td colSpan={4} className="py-4 px-4 text-right text-white font-bold">Total:</td>
                      <td className="py-4 px-4 text-center text-white font-bold">{totalSKS}</td>
                      <td colSpan={2} className="py-4 px-4 text-center">
                        <span className="inline-block px-4 py-2 bg-purple-600 text-white rounded-lg font-bold text-lg">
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
