'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ParentHeader from '../components/ParentHeader';

interface AttendanceData {
  id: string;
  tanggal: string;
  status: 'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA';
  keterangan: string | null;
  mataKuliah: {
    id: string;
    nama: string;
    code: string | null;
  };
  guru: {
    profile_staff: {
      namaLengkap: string | null;
    } | null;
  } | null;
}

interface AttendanceStats {
  total: number;
  hadir: number;
  sakit: number;
  izin: number;
  alfa: number;
}

interface MataKuliahAttendance {
  mataKuliah: {
    id: string;
    nama: string;
    code: string | null;
  };
  records: AttendanceData[];
  stats: AttendanceStats;
}

interface DwiWulan {
  id: string;
  dwiWulanKe: number;
  nama: string;
  status: string;
  tanggalMulai: string;
  tanggalSelesai: string;
}

export default function ParentAttendancePage() {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [attendance, setAttendance] = useState<AttendanceData[]>([]);
  const [attendanceByMataKuliah, setAttendanceByMataKuliah] = useState<MataKuliahAttendance[]>([]);
  const [stats, setStats] = useState<AttendanceStats>({ total: 0, hadir: 0, sakit: 0, izin: 0, alfa: 0 });
  const [dwiWulanList, setDwiWulanList] = useState<DwiWulan[]>([]);
  const [selectedDwiWulanId, setSelectedDwiWulanId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [expandedMataKuliah, setExpandedMataKuliah] = useState<string | null>(null);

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

    fetchAttendance(nim, token);
  }, [isHydrated, router]);

  const fetchAttendance = async (nim: string, token: string, dwiWulanId?: string) => {
    try {
      const url = dwiWulanId 
        ? `/api/parent/attendance?nim=${nim}&token=${token}&dwiWulanId=${dwiWulanId}`
        : `/api/parent/attendance?nim=${nim}&token=${token}`;
      
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setAttendance(data.data.attendance);
        setAttendanceByMataKuliah(data.data.attendanceByMataKuliah);
        setStats(data.data.statistics);
        setDwiWulanList(data.data.dwiWulanList);
        setSelectedDwiWulanId(data.data.selectedDwiWulanId || '');
      }
    } catch (error) {
      console.error('Failed to fetch attendance:', error);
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
      fetchAttendance(nim, token, newDwiWulanId);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'HADIR': return 'bg-green-600';
      case 'SAKIT': return 'bg-yellow-600';
      case 'IZIN': return 'bg-blue-600';
      case 'ALFA': return 'bg-red-600';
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

        {/* Attendance by Mata Kuliah */}
        <div className="backdrop-blur-sm bg-white/90 rounded-xl shadow-2xl overflow-hidden border border-white/20">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-8 px-8">
            <h2 className="text-3xl font-bold text-center text-white flex items-center justify-center gap-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Attendance Records by Course
            </h2>
          </div>

          <div className="p-8">
            {attendanceByMataKuliah.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p className="text-gray-600 text-lg">No attendance records available</p>
              </div>
            ) : (
              <div className="space-y-4">
                {attendanceByMataKuliah.map((mataKuliahData) => (
                  <div key={mataKuliahData.mataKuliah.id} className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200">
                    {/* Header - Course Info & Stats */}
                    <div 
                      className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => setExpandedMataKuliah(
                        expandedMataKuliah === mataKuliahData.mataKuliah.id 
                          ? null 
                          : mataKuliahData.mataKuliah.id
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-1">
                            {mataKuliahData.mataKuliah.nama}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            Code: {mataKuliahData.mataKuliah.code || '-'}
                          </p>
                        </div>
                        
                        {/* Stats Grid */}
                        <div className="flex gap-4 items-center">
                          <div className="text-center px-4 py-2 bg-gray-100 rounded-lg">
                            <p className="text-gray-600 text-xs mb-1">Total</p>
                            <p className="text-2xl font-bold text-gray-900">{mataKuliahData.stats.total}</p>
                          </div>
                          <div className="text-center px-4 py-2 bg-green-100 rounded-lg">
                            <p className="text-green-700 text-xs mb-1">Present</p>
                            <p className="text-2xl font-bold text-green-700">{mataKuliahData.stats.hadir}</p>
                          </div>
                          <div className="text-center px-4 py-2 bg-yellow-100 rounded-lg">
                            <p className="text-yellow-700 text-xs mb-1">Sick</p>
                            <p className="text-2xl font-bold text-yellow-700">{mataKuliahData.stats.sakit}</p>
                          </div>
                          <div className="text-center px-4 py-2 bg-blue-100 rounded-lg">
                            <p className="text-blue-700 text-xs mb-1">Permission</p>
                            <p className="text-2xl font-bold text-blue-700">{mataKuliahData.stats.izin}</p>
                          </div>
                          <div className="text-center px-4 py-2 bg-red-100 rounded-lg">
                            <p className="text-red-700 text-xs mb-1">Absent</p>
                            <p className="text-2xl font-bold text-red-700">{mataKuliahData.stats.alfa}</p>
                          </div>
                          
                          {/* Expand Icon */}
                          <svg 
                            className={`w-6 h-6 text-gray-600 transition-transform ${
                              expandedMataKuliah === mataKuliahData.mataKuliah.id ? 'rotate-180' : ''
                            }`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedMataKuliah === mataKuliahData.mataKuliah.id && (
                      <div className="border-t border-gray-200 bg-gray-50">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-gray-200 bg-white">
                                <th className="text-left py-3 px-4 text-gray-700 font-semibold">Date</th>
                                <th className="text-center py-3 px-4 text-gray-700 font-semibold">Status</th>
                                <th className="text-left py-3 px-4 text-gray-700 font-semibold">Teacher</th>
                                <th className="text-left py-3 px-4 text-gray-700 font-semibold">Notes</th>
                              </tr>
                            </thead>
                            <tbody>
                              {mataKuliahData.records.map((record) => (
                                <tr key={record.id} className="border-b border-gray-200 hover:bg-white transition-colors">
                                  <td className="py-3 px-4 text-gray-900">
                                    {new Date(record.tanggal).toLocaleDateString('id-ID', {
                                      weekday: 'short',
                                      year: 'numeric',
                                      month: 'short',
                                      day: 'numeric'
                                    })}
                                  </td>
                                  <td className="py-3 px-4 text-center">
                                    <span className={`inline-block px-3 py-1 ${getStatusColor(record.status)} text-white rounded-full text-sm font-semibold shadow-sm`}>
                                      {record.status}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4 text-gray-700">
                                    {record.guru?.profile_staff?.namaLengkap || '-'}
                                  </td>
                                  <td className="py-3 px-4 text-gray-600">{record.keterangan || '-'}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
