'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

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
  const [attendance, setAttendance] = useState<AttendanceData[]>([]);
  const [attendanceByMataKuliah, setAttendanceByMataKuliah] = useState<MataKuliahAttendance[]>([]);
  const [stats, setStats] = useState<AttendanceStats>({ total: 0, hadir: 0, sakit: 0, izin: 0, alfa: 0 });
  const [dwiWulanList, setDwiWulanList] = useState<DwiWulan[]>([]);
  const [selectedDwiWulanId, setSelectedDwiWulanId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [expandedMataKuliah, setExpandedMataKuliah] = useState<string | null>(null);

  useEffect(() => {
    const nim = sessionStorage.getItem('parent_nim');
    const token = sessionStorage.getItem('parent_token');

    if (!nim || !token) {
      router.push('/parent/login');
      return;
    }

    fetchAttendance(nim, token);
  }, [router]);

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
              className="text-white hover:text-blue-300 transition-colors pb-2 border-b-2 border-blue-400 font-semibold"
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
        {/* Dwi Wulan Selector */}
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

        {/* Attendance by Mata Kuliah */}
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <div className="bg-black py-6 px-8">
            <h2 className="text-3xl font-bold text-center text-blue-400">Attendance Records by Course</h2>
          </div>

          <div className="p-8">
            {attendanceByMataKuliah.length === 0 ? (
              <p className="text-center text-gray-400 py-8">No attendance records available</p>
            ) : (
              <div className="space-y-4">
                {attendanceByMataKuliah.map((mataKuliahData) => (
                  <div key={mataKuliahData.mataKuliah.id} className="bg-gray-700 rounded-lg overflow-hidden">
                    {/* Header - Course Info & Stats */}
                    <div 
                      className="p-6 cursor-pointer hover:bg-gray-650 transition-colors"
                      onClick={() => setExpandedMataKuliah(
                        expandedMataKuliah === mataKuliahData.mataKuliah.id 
                          ? null 
                          : mataKuliahData.mataKuliah.id
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-white mb-1">
                            {mataKuliahData.mataKuliah.nama}
                          </h3>
                          <p className="text-gray-400 text-sm">
                            Code: {mataKuliahData.mataKuliah.code || '-'}
                          </p>
                        </div>
                        
                        {/* Stats Grid */}
                        <div className="flex gap-4 items-center">
                          <div className="text-center px-4 py-2 bg-gray-800 rounded-lg">
                            <p className="text-gray-400 text-xs mb-1">Total</p>
                            <p className="text-2xl font-bold text-white">{mataKuliahData.stats.total}</p>
                          </div>
                          <div className="text-center px-4 py-2 bg-green-900 rounded-lg">
                            <p className="text-green-300 text-xs mb-1">Present</p>
                            <p className="text-2xl font-bold text-white">{mataKuliahData.stats.hadir}</p>
                          </div>
                          <div className="text-center px-4 py-2 bg-yellow-900 rounded-lg">
                            <p className="text-yellow-300 text-xs mb-1">Sick</p>
                            <p className="text-2xl font-bold text-white">{mataKuliahData.stats.sakit}</p>
                          </div>
                          <div className="text-center px-4 py-2 bg-blue-900 rounded-lg">
                            <p className="text-blue-300 text-xs mb-1">Permission</p>
                            <p className="text-2xl font-bold text-white">{mataKuliahData.stats.izin}</p>
                          </div>
                          <div className="text-center px-4 py-2 bg-red-900 rounded-lg">
                            <p className="text-red-300 text-xs mb-1">Absent</p>
                            <p className="text-2xl font-bold text-white">{mataKuliahData.stats.alfa}</p>
                          </div>
                          
                          {/* Expand Icon */}
                          <svg 
                            className={`w-6 h-6 text-gray-400 transition-transform ${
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
                      <div className="border-t border-gray-600 bg-gray-750">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-gray-600 bg-gray-800">
                                <th className="text-left py-3 px-4 text-gray-300 font-semibold">Date</th>
                                <th className="text-center py-3 px-4 text-gray-300 font-semibold">Status</th>
                                <th className="text-left py-3 px-4 text-gray-300 font-semibold">Teacher</th>
                                <th className="text-left py-3 px-4 text-gray-300 font-semibold">Notes</th>
                              </tr>
                            </thead>
                            <tbody>
                              {mataKuliahData.records.map((record) => (
                                <tr key={record.id} className="border-b border-gray-600 hover:bg-gray-700 transition-colors">
                                  <td className="py-3 px-4 text-white">
                                    {new Date(record.tanggal).toLocaleDateString('id-ID', {
                                      weekday: 'short',
                                      year: 'numeric',
                                      month: 'short',
                                      day: 'numeric'
                                    })}
                                  </td>
                                  <td className="py-3 px-4 text-center">
                                    <span className={`inline-block px-3 py-1 ${getStatusColor(record.status)} text-white rounded-full text-sm font-semibold`}>
                                      {record.status}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4 text-gray-300">
                                    {record.guru?.profile_staff?.namaLengkap || '-'}
                                  </td>
                                  <td className="py-3 px-4 text-gray-400">{record.keterangan || '-'}</td>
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
