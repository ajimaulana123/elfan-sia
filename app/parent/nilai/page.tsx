'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ParentHeader from '../components/ParentHeader';
import DwiWulanPDFExport from './DwiWulanPDFExport';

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
  const [selectedDwiWulanName, setSelectedDwiWulanName] = useState<string>('');
  const [selectedDwiWulanKe, setSelectedDwiWulanKe] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [studentName, setStudentName] = useState('');
  const [studentNIM, setStudentNIM] = useState('');
  const [studentTTL, setStudentTTL] = useState('');

  useEffect(() => {
    const nim = sessionStorage.getItem('parent_nim');
    const token = sessionStorage.getItem('parent_token');

    if (!nim || !token) {
      router.push('/parent/login');
      return;
    }

    setStudentNIM(nim);
    fetchStudentData(nim, token);
    fetchGrades(nim, token);
  }, [router]);

  const fetchStudentData = async (nim: string, token: string) => {
    try {
      const res = await fetch(`/api/parent/student?nim=${nim}&token=${token}`);
      if (res.ok) {
        const response = await res.json();
        const student = response.data;
        
        if (student?.profile_mahasiswa) {
          setStudentName(student.profile_mahasiswa.namaLengkap || '');
          
          // Construct TTL (Tempat Tanggal Lahir)
          const tempatLahir = student.profile_mahasiswa.tempatLahir || '';
          const tanggalLahir = student.profile_mahasiswa.tanggalLahir 
            ? new Date(student.profile_mahasiswa.tanggalLahir).toLocaleDateString('id-ID')
            : '';
          
          const ttl = tempatLahir && tanggalLahir 
            ? `${tempatLahir}, ${tanggalLahir}`
            : '';
          
          setStudentTTL(ttl);
        }
      }
    } catch (error) {
      console.error('Failed to fetch student data:', error);
    }
  };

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
    
    // Find selected dwi wulan details
    const selected = dwiWulanList.find(dw => dw.id === newDwiWulanId);
    if (selected) {
      setSelectedDwiWulanName(selected.nama);
      setSelectedDwiWulanKe(selected.dwiWulanKe);
    }
    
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
        {/* Dwi Wulan Selector */}
        {dwiWulanList.length > 0 && (
          <div className="mb-6 backdrop-blur-sm bg-white/90 rounded-xl shadow-lg p-6 border border-white/20">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="dwiWulan" className="text-gray-900 font-semibold text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Select Period:
              </label>
              <select
                id="dwiWulan"
                value={selectedDwiWulanId}
                onChange={handleDwiWulanChange}
                className="bg-white text-gray-900 px-4 py-2.5 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[300px] shadow-sm hover:border-blue-300 transition-colors"
              >
                {dwiWulanList.map((dw) => (
                  <option key={dw.id} value={dw.id}>
                    {dw.nama} ({dw.status}) - {new Date(dw.tanggalMulai).toLocaleDateString('id-ID')} to {new Date(dw.tanggalSelesai).toLocaleDateString('id-ID')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div className="backdrop-blur-sm bg-white/90 rounded-xl shadow-2xl overflow-hidden border border-white/20">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-8 px-8">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Student Grades
              </h2>
              {selectedDwiWulanId && (
                <DwiWulanPDFExport 
                  studentName={studentName || 'Siswa'} 
                  studentNIM={studentNIM}
                  studentTTL={studentTTL}
                  selectedDwiWulanId={selectedDwiWulanId}
                  selectedDwiWulanName={selectedDwiWulanName}
                  selectedDwiWulanKe={selectedDwiWulanKe}
                  courseGrades={courseGrades}
                />
              )}
            </div>
          </div>

          <div className="p-8">
            {courseGrades.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-600 text-lg">Belum ada data nilai</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-center py-4 px-4 text-gray-700 font-semibold w-16">No</th>
                      <th className="text-left py-4 px-4 text-gray-700 font-semibold w-24">Kode</th>
                      <th className="text-left py-4 px-4 text-gray-700 font-semibold">Mata Kuliah</th>
                      <th className="text-center py-4 px-4 text-gray-700 font-semibold w-20">KKM</th>
                      <th className="text-center py-4 px-4 text-gray-700 font-semibold w-24">Nilai</th>
                      <th className="text-center py-4 px-4 text-gray-700 font-semibold w-24">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courseGrades.map((course, index) => {
                      const letterGrade = getLetterGrade(course.averageGrade);
                      return (
                        <tr key={index} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors">
                          <td className="py-4 px-4 text-center text-gray-600">{index + 1}</td>
                          <td className="py-4 px-4 text-gray-700 font-mono">{course.courseCode}</td>
                          <td className="py-4 px-4 text-gray-900 font-medium">{course.courseName}</td>
                          <td className="py-4 px-4 text-center text-gray-600">{course.kkm}</td>
                          <td className="py-4 px-4 text-center">
                            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold text-lg shadow-md">
                              {course.averageGrade}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center">
                            <span className={`inline-block px-4 py-2 ${getGradeColor(letterGrade)} text-white rounded-lg font-bold text-lg shadow-md`}>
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
