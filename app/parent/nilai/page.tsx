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

interface DwiWulan {
  id: string;
  dwiWulanKe: number;
  nama: string;
  status: string;
  tanggalMulai: string;
  tanggalSelesai: string;
}

interface CourseGrade {
  courseName: string;
  courseCode: string;
  kkm: number;
  averageGrade: number;
}

export default function ParentGradesPage() {
  const router = useRouter();
  const [courseGrades, setCourseGrades] = useState<CourseGrade[]>([]);
  const [dwiWulanList, setDwiWulanList] = useState<DwiWulan[]>([]);
  const [selectedDwiWulanId, setSelectedDwiWulanId] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const nim = sessionStorage.getItem('parent_nim');
    const token = sessionStorage.getItem('parent_token');

    if (!nim || !token) {
      router.push('/parent/login');
      return;
    }

    fetchGrades(nim, token);
  }, [router]);

  const fetchGrades = async (nim: string, token: string, dwiWulanId?: string) => {
    try {
      const url = dwiWulanId 
        ? `/api/parent/grades?nim=${nim}&token=${token}&dwiWulanId=${dwiWulanId}`
        : `/api/parent/grades?nim=${nim}&token=${token}`;
      
      const res = await fetch(url);
      if (res.ok) {
        const response = await res.json();
        setDwiWulanList(response.data.dwiWulanList);
        setSelectedDwiWulanId(response.data.selectedDwiWulanId || '');
        processGrades(response.data.grades);
      }
    } catch (error) {
      console.error('Failed to fetch grades:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDwiWulanChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nim = sessionStorage.getItem('parent_nim');
    const token = sessionStorage.getItem('parent_token');
    const newDwiWulanId = e.target.value;
    
    setSelectedDwiWulanId(newDwiWulanId);
    setLoading(true);
    
    if (nim && token) {
      fetchGrades(nim, token, newDwiWulanId);
    }
  };

  const processGrades = (gradesData: GradeData[]) => {
    const courseMap = new Map<string, { grades: number[], sks: number, code: string }>();

    gradesData.forEach(grade => {
      const courseName = grade.mataKuliah.nama;
      if (!courseMap.has(courseName)) {
        courseMap.set(courseName, {
          grades: [],
          sks: grade.mataKuliah.sks || 0,
          code: grade.mataKuliah.code || '-'
        });
      }
      courseMap.get(courseName)!.grades.push(grade.nilai);
    });

    const processed: CourseGrade[] = [];
    courseMap.forEach((value, courseName) => {
      const avgGrade = value.grades.reduce((a, b) => a + b, 0) / value.grades.length;
      processed.push({
        courseName,
        courseCode: value.code,
        kkm: 70,
        averageGrade: Math.round(avgGrade * 100) / 100
      });
    });

    setCourseGrades(processed);
  };

  const getLetterGrade = (nilai: number): string => {
    if (nilai >= 85) return 'A';
    if (nilai >= 70) return 'B';
    if (nilai >= 60) return 'C';
    if (nilai >= 50) return 'D';
    return 'E';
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
              className="text-white hover:text-blue-300 transition-colors pb-2 border-b-2 border-blue-400 font-semibold"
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
              className="text-white hover:text-blue-300 transition-colors pb-2 hover:border-b-2 hover:border-blue-400"
            >
              Transkrip
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Dwi Wulan Selector - Only show if there are dwi wulan options */}
        {dwiWulanList.length > 0 && (
          <div className="mb-6 flex items-center justify-between bg-gray-800 rounded-lg p-4">
            <label htmlFor="dwiWulan" className="text-white font-semibold text-lg">
              Select Period:
            </label>
            <select
              id="dwiWulan"
              value={selectedDwiWulanId}
              onChange={handleDwiWulanChange}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[300px]"
            >
              {dwiWulanList.map((dw) => (
                <option key={dw.id} value={dw.id}>
                  {dw.nama} ({dw.status}) - {new Date(dw.tanggalMulai).toLocaleDateString('id-ID')} to {new Date(dw.tanggalSelesai).toLocaleDateString('id-ID')}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <div className="bg-black py-6 px-8">
            <h2 className="text-3xl font-bold text-center text-blue-400">Student Grades</h2>
          </div>

          <div className="p-8">
            {courseGrades.length === 0 ? (
              <p className="text-center text-gray-400 py-8">Belum ada data nilai</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-700">
                      <th className="text-center py-4 px-4 text-gray-300 font-semibold w-16">No</th>
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold w-24">Kode</th>
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold">Mata Kuliah</th>
                      <th className="text-center py-4 px-4 text-gray-300 font-semibold w-20">KKM</th>
                      <th className="text-center py-4 px-4 text-gray-300 font-semibold w-24">Nilai</th>
                      <th className="text-center py-4 px-4 text-gray-300 font-semibold w-24">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courseGrades.map((course, index) => {
                      const letterGrade = getLetterGrade(course.averageGrade);
                      return (
                        <tr key={index} className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
                          <td className="py-4 px-4 text-center text-gray-400">{index + 1}</td>
                          <td className="py-4 px-4 text-gray-400 font-mono">{course.courseCode}</td>
                          <td className="py-4 px-4 text-white font-medium">{course.courseName}</td>
                          <td className="py-4 px-4 text-center text-gray-400">{course.kkm}</td>
                          <td className="py-4 px-4 text-center">
                            <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-lg">
                              {course.averageGrade}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center">
                            <span className={`inline-block px-4 py-2 ${getGradeColor(letterGrade)} text-white rounded-lg font-bold text-lg`}>
                              {letterGrade}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
