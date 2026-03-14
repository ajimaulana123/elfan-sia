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
  const [isHydrated, setIsHydrated] = useState(false);
  const [courseGrades, setCourseGrades] = useState<CourseGrade[]>([]);
  const [dwiWulanList, setDwiWulanList] = useState<DwiWulan[]>([]);
  const [selectedDwiWulanId, setSelectedDwiWulanId] = useState<string>('');
  const [selectedDwiWulanName, setSelectedDwiWulanName] = useState<string>('');
  const [selectedDwiWulanKe, setSelectedDwiWulanKe] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [studentName, setStudentName] = useState('');
  const [studentNIM, setStudentNIM] = useState('');
  const [studentTTL, setStudentTTL] = useState('');
  const [activeTab, setActiveTab] = useState<'kompetensi' | 'kepribadian' | 'adab'>('kompetensi');
  const [penilaianData, setPenilaianData] = useState<any>(null);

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

    setStudentNIM(nim);
    fetchStudentData(nim, token);
    fetchGrades(nim, token);
    fetchPenilaian(nim, token);
  }, [isHydrated, router]);

  const fetchStudentData = async (nim: string, token: string) => {
    try {
      const res = await fetch(`/api/parent/student?nim=${nim}&token=${token}`);
      if (res.ok) {
        const response = await res.json();
        const student = response.data;
        
        if (student?.profile_mahasiswa) {
          setStudentName(student.profile_mahasiswa.namaLengkap || '');
          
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
        
        // Jika tidak ada dwiWulanId yang dipilih, cari yang status aktif
        let selectedId = dwiWulanId || response.data.selectedDwiWulanId;
        if (!selectedId && response.data.dwiWulanList && response.data.dwiWulanList.length > 0) {
          const activeDwiWulan = response.data.dwiWulanList.find((dw: DwiWulan) => dw.status === 'AKTIF' || dw.status === 'aktif');
          if (activeDwiWulan) {
            selectedId = activeDwiWulan.id;
            setSelectedDwiWulanName(activeDwiWulan.nama);
            setSelectedDwiWulanKe(activeDwiWulan.dwiWulanKe);
          }
        }
        
        setSelectedDwiWulanId(selectedId || '');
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
    
    const selected = dwiWulanList.find(dw => dw.id === newDwiWulanId);
    if (selected) {
      setSelectedDwiWulanName(selected.nama);
      setSelectedDwiWulanKe(selected.dwiWulanKe);
    }
    
    setSelectedDwiWulanId(newDwiWulanId);
    setLoading(true);
    
    if (nim && token) {
      fetchGrades(nim, token, newDwiWulanId);
      fetchPenilaian(nim, token, newDwiWulanId);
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

  const fetchPenilaian = async (nim: string, token: string, dwiWulanId?: string) => {
    try {
      const url = dwiWulanId
        ? `/api/parent/penilaian-dosen-wali?nim=${nim}&token=${token}&dwiWulanId=${dwiWulanId}`
        : `/api/parent/penilaian-dosen-wali?nim=${nim}&token=${token}`;
      
      const res = await fetch(url);
      if (res.ok) {
        const response = await res.json();
        if (response.data) {
          setPenilaianData(response.data);
        }
      }
    } catch (error) {
      console.error('Failed to fetch penilaian:', error);
    }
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

  const calculateSummaryStats = () => {
    if (courseGrades.length === 0) {
      return { totalGrades: 0, averageGrade: 0, totalCourses: 0 };
    }

    const totalGrades = courseGrades.reduce((sum, course) => sum + course.averageGrade, 0);
    const averageGrade = Math.round((totalGrades / courseGrades.length) * 100) / 100;
    const totalCourses = courseGrades.length;

    return { totalGrades, averageGrade, totalCourses };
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

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Report Title */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">LAPORAN HASIL ASSESMENT</h1>
          <h2 className="text-2xl font-semibold text-blue-600 mb-1">ELFAN AI ACADEMY</h2>
          <p className="text-lg text-gray-700">
            Periodik {selectedDwiWulanName || 'Dwi Wulan'}
          </p>
        </div>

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
                Penilaian Siswa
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

          {/* Tab Navigation */}
          <div className="border-b border-gray-200 bg-gray-50">
            <div className="flex gap-0">
              <button
                onClick={() => setActiveTab('kompetensi')}
                className={`flex-1 py-4 px-6 font-semibold text-center transition-all ${
                  activeTab === 'kompetensi'
                    ? 'bg-white text-blue-600 border-b-4 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Uji Kompetensi
                </div>
              </button>
              <button
                onClick={() => setActiveTab('kepribadian')}
                className={`flex-1 py-4 px-6 font-semibold text-center transition-all ${
                  activeTab === 'kepribadian'
                    ? 'bg-white text-blue-600 border-b-4 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-2a6 6 0 0112 0v2zm0 0h6v-2a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  Aspek Kepribadian
                </div>
              </button>
              <button
                onClick={() => setActiveTab('adab')}
                className={`flex-1 py-4 px-6 font-semibold text-center transition-all ${
                  activeTab === 'adab'
                    ? 'bg-white text-blue-600 border-b-4 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m0 0l-2-1m2 1v2.5M14 4l-2 1m0 0l-2-1m2 1v2.5" />
                  </svg>
                  Aspek Adab
                </div>
              </button>
            </div>
          </div>

          <div className="p-8">
            {courseGrades.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-600 text-lg">Belum ada data penilaian</p>
              </div>
            ) : (
              <>
                {activeTab === 'kompetensi' && (
                  <>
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
                  </>
                )}

                {activeTab === 'kepribadian' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Aspek Kepribadian Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b-2 border-gray-200 bg-gray-50">
                            <th className="text-center py-4 px-4 text-gray-700 font-semibold w-12">No.</th>
                            <th className="text-left py-4 px-4 text-gray-700 font-semibold">Aspek Penilaian</th>
                            <th className="text-center py-4 px-4 text-gray-700 font-semibold w-16">Nilai</th>
                          </tr>
                        </thead>
                        <tbody>
                          {penilaianData ? (
                            <>
                              {[
                                { no: 1, label: 'Kemandirian', key: 'kemandirian' },
                                { no: 2, label: 'Tanggung Jawab', key: 'tanggung_jawab' },
                                { no: 3, label: 'Komunikasi', key: 'komunikasi' },
                                { no: 4, label: 'Berpikir Kritis', key: 'berpikir_kritis' },
                                { no: 5, label: 'Keberanian', key: 'keberanian' },
                                { no: 6, label: 'Kedisiplinan', key: 'kedisiplinan' },
                                { no: 7, label: 'Adaptasi', key: 'adaptasi' },
                                { no: 8, label: 'Pemecahan Masalah', key: 'pemecahan_masalah' },
                                { no: 9, label: 'Inisiatif', key: 'inisiatif' },
                                { no: 10, label: 'Kolaborasi', key: 'kolaborasi' },
                              ].map((item) => {
                                const nilai = penilaianData.aspek_kepribadian[item.key];
                                const getGradeColor = (grade: string) => {
                                  switch (grade) {
                                    case 'A': return 'bg-blue-100 text-blue-700';
                                    case 'B': return 'bg-yellow-100 text-yellow-700';
                                    case 'C': return 'bg-orange-100 text-orange-700';
                                    case 'D': return 'bg-red-100 text-red-700';
                                    default: return 'bg-gray-100 text-gray-700';
                                  }
                                };

                                return (
                                  <tr key={item.key} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors">
                                    <td className="py-4 px-4 text-center text-gray-600">{item.no}</td>
                                    <td className="py-4 px-4 text-gray-900 font-medium">{item.label}</td>
                                    <td className="py-4 px-4 text-center">
                                      <span className={`inline-block px-4 py-2 ${getGradeColor(nilai || '-')} rounded-lg font-semibold`}>
                                        {nilai || '-'}
                                      </span>
                                    </td>
                                  </tr>
                                );
                              })}
                            </>
                          ) : (
                            <tr>
                              <td colSpan={3} className="py-8 px-4 text-center text-gray-500">
                                Belum ada data penilaian kepribadian
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Kehadiran Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b-2 border-gray-200 bg-gray-50">
                            <th className="text-center py-4 px-4 text-gray-700 font-semibold w-12">No.</th>
                            <th className="text-left py-4 px-4 text-gray-700 font-semibold">Kehadiran</th>
                            <th className="text-center py-4 px-4 text-gray-700 font-semibold w-16">Ktr</th>
                          </tr>
                        </thead>
                        <tbody>
                          {penilaianData?.keaktifan ? (
                            <>
                              {/* Bulan 1 Header */}
                              <tr className="border-b border-gray-200 bg-blue-50">
                                <td className="py-3 px-4 text-center text-gray-700 font-semibold">1</td>
                                <td colSpan={2} className="py-3 px-4 text-gray-700 font-semibold">{penilaianData.keaktifan.bulan1?.nama}</td>
                              </tr>
                              {/* Bulan 1 Details */}
                              {[
                                { label: 'Hadir', value: penilaianData.keaktifan.bulan1?.hadir },
                                { label: 'Sakit', value: penilaianData.keaktifan.bulan1?.sakit },
                                { label: 'Izin', value: penilaianData.keaktifan.bulan1?.izin },
                                { label: 'Tanpa Keterangan', value: penilaianData.keaktifan.bulan1?.tanpaKeterangan },
                              ].map((item, idx) => (
                                <tr key={`bulan1-${idx}`} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors">
                                  <td className="py-4 px-4 text-center text-gray-600">-</td>
                                  <td className="py-4 px-4 text-gray-700">{item.label}</td>
                                  <td className="py-4 px-4 text-center text-gray-600 font-medium">{item.value}</td>
                                </tr>
                              ))}
                              {/* Bulan 2 Header */}
                              <tr className="border-b border-gray-200 bg-blue-50">
                                <td className="py-3 px-4 text-center text-gray-700 font-semibold">2</td>
                                <td colSpan={2} className="py-3 px-4 text-gray-700 font-semibold">{penilaianData.keaktifan.bulan2?.nama}</td>
                              </tr>
                              {/* Bulan 2 Details */}
                              {[
                                { label: 'Hadir', value: penilaianData.keaktifan.bulan2?.hadir },
                                { label: 'Sakit', value: penilaianData.keaktifan.bulan2?.sakit },
                                { label: 'Izin', value: penilaianData.keaktifan.bulan2?.izin },
                                { label: 'Tanpa Keterangan', value: penilaianData.keaktifan.bulan2?.tanpaKeterangan },
                              ].map((item, idx) => (
                                <tr key={`bulan2-${idx}`} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors">
                                  <td className="py-4 px-4 text-center text-gray-600">-</td>
                                  <td className="py-4 px-4 text-gray-700">{item.label}</td>
                                  <td className="py-4 px-4 text-center text-gray-600 font-medium">{item.value}</td>
                                </tr>
                              ))}
                            </>
                          ) : (
                            <tr>
                              <td colSpan={3} className="py-8 px-4 text-center text-gray-500">
                                Belum ada data kehadiran
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'adab' && (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-200 bg-gray-50">
                          <th className="text-center py-4 px-4 text-gray-700 font-semibold w-16">No.</th>
                          <th className="text-left py-4 px-4 text-gray-700 font-semibold">Aspek Penilaian</th>
                          <th className="text-center py-4 px-4 text-gray-700 font-semibold w-24">Nilai</th>
                          <th className="text-left py-4 px-4 text-gray-700 font-semibold">Deskripsi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {penilaianData ? (
                          <>
                            {[
                              { no: 1, label: 'Adab Kepada Allah & Rasul-Nya', key: 'adab_kepada_allah', descKey: 'deskripsi_adab_allah' },
                              { no: 2, label: 'Adab Kepada Ilmu & Guru', key: 'adab_kepada_ilmu', descKey: 'deskripsi_adab_ilmu' },
                              { no: 3, label: 'Adab Kepada Lingkungan', key: 'adab_kepada_lingkungan', descKey: 'deskripsi_adab_lingkungan' },
                            ].map((item) => {
                              const nilai = penilaianData.aspek_adab[item.key];
                              const deskripsi = penilaianData.aspek_adab[item.descKey];
                              
                              const getGradeColor = (grade: string) => {
                                switch (grade) {
                                  case 'A': return 'bg-blue-100 text-blue-700';
                                  case 'B': return 'bg-yellow-100 text-yellow-700';
                                  case 'C': return 'bg-orange-100 text-orange-700';
                                  case 'D': return 'bg-red-100 text-red-700';
                                  default: return 'bg-gray-100 text-gray-700';
                                }
                              };

                              // Parse deskripsi if it contains newlines (bullet points)
                              const deskripsiLines = deskripsi 
                                ? deskripsi.split('\n').filter((line: string) => line.trim())
                                : [];

                              return (
                                <tr key={item.key} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors">
                                  <td className="py-4 px-4 text-center text-gray-600">{item.no}</td>
                                  <td className="py-4 px-4 text-gray-900 font-medium">
                                    <div className="font-semibold">{item.label}</div>
                                  </td>
                                  <td className="py-4 px-4 text-center">
                                    <span className={`inline-block px-4 py-2 ${getGradeColor(nilai || '-')} rounded-lg font-semibold`}>
                                      {nilai || '-'}
                                    </span>
                                  </td>
                                  <td className="py-4 px-4 text-gray-700 text-sm">
                                    {deskripsiLines.length > 0 ? (
                                      deskripsiLines.map((line: string, idx: number) => (
                                        <div key={idx}>• {line.trim()}</div>
                                      ))
                                    ) : (
                                      <div className="text-gray-500 italic">Tidak ada deskripsi</div>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </>
                        ) : (
                          <tr>
                            <td colSpan={4} className="py-8 px-4 text-center text-gray-500">
                              Belum ada data penilaian adab
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
