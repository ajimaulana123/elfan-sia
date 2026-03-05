'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface AttendanceData {
  id: string;
  tanggal: string;
  status: 'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA';
  keterangan: string | null;
  mataKuliah: {
    nama: string;
    code: string | null;
  };
  guru: {
    profileStaff: {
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

export default function ParentAttendancePage() {
  const router = useRouter();
  const [attendance, setAttendance] = useState<AttendanceData[]>([]);
  const [stats, setStats] = useState<AttendanceStats>({ total: 0, hadir: 0, sakit: 0, izin: 0, alfa: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const nim = sessionStorage.getItem('parent_nim');
    const token = sessionStorage.getItem('parent_token');

    if (!nim || !token) {
      router.push('/parent/login');
      return;
    }

    fetchAttendance(nim, token);
  }, [router]);

  const fetchAttendance = async (nim: string, token: string) => {
    try {
      const res = await fetch(`/api/parent/attendance?nim=${nim}&token=${token}`);
      if (res.ok) {
        const data = await res.json();
        setAttendance(data.data.attendance);
        setStats(data.data.statistics);
      }
    } catch (error) {
      console.error('Failed to fetch attendance:', error);
    } finally {
      setLoading(false);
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
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">Total</p>
            <p className="text-3xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="bg-green-900 rounded-lg p-6 text-center">
            <p className="text-green-300 text-sm mb-2">Present</p>
            <p className="text-3xl font-bold text-white">{stats.hadir}</p>
          </div>
          <div className="bg-yellow-900 rounded-lg p-6 text-center">
            <p className="text-yellow-300 text-sm mb-2">Sick</p>
            <p className="text-3xl font-bold text-white">{stats.sakit}</p>
          </div>
          <div className="bg-blue-900 rounded-lg p-6 text-center">
            <p className="text-blue-300 text-sm mb-2">Permission</p>
            <p className="text-3xl font-bold text-white">{stats.izin}</p>
          </div>
          <div className="bg-red-900 rounded-lg p-6 text-center">
            <p className="text-red-300 text-sm mb-2">Absent</p>
            <p className="text-3xl font-bold text-white">{stats.alfa}</p>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <div className="bg-black py-6 px-8">
            <h2 className="text-3xl font-bold text-center text-blue-400">Attendance Records</h2>
          </div>

          <div className="p-8">
            {attendance.length === 0 ? (
              <p className="text-center text-gray-400 py-8">No attendance records available</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-3 px-4 text-gray-300 font-semibold">Date</th>
                      <th className="text-left py-3 px-4 text-gray-300 font-semibold">Course</th>
                      <th className="text-left py-3 px-4 text-gray-300 font-semibold">Code</th>
                      <th className="text-center py-3 px-4 text-gray-300 font-semibold">Status</th>
                      <th className="text-left py-3 px-4 text-gray-300 font-semibold">Teacher</th>
                      <th className="text-left py-3 px-4 text-gray-300 font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendance.map((record) => (
                      <tr key={record.id} className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
                        <td className="py-3 px-4 text-white">
                          {new Date(record.tanggal).toLocaleDateString('id-ID')}
                        </td>
                        <td className="py-3 px-4 text-white">{record.mataKuliah.nama}</td>
                        <td className="py-3 px-4 text-gray-400">{record.mataKuliah.code || '-'}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`inline-block px-3 py-1 ${getStatusColor(record.status)} text-white rounded-full text-sm font-semibold`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-400">
                          {record.guru?.profileStaff?.namaLengkap || '-'}
                        </td>
                        <td className="py-3 px-4 text-gray-400">{record.keterangan || '-'}</td>
                      </tr>
                    ))}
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
