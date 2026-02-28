'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

interface StudentData {
  profileMahasiswa: {
    nim: string;
    namaLengkap: string;
    prodi: { nama: string; jenjang: string };
    angkatan: string;
    semester: number;
    statusMahasiswa: string;
  };
}

interface GradeData {
  jenisAsesmen: string;
  nilai: number;
  mataKuliah: { nama: string; code: string };
  createdAt: string;
}

interface AttendanceStats {
  total: number;
  hadir: number;
  sakit: number;
  izin: number;
  alfa: number;
}

export default function ParentDashboard() {
  const router = useRouter();
  const [student, setStudent] = useState<StudentData | null>(null);
  const [grades, setGrades] = useState<GradeData[]>([]);
  const [attendanceStats, setAttendanceStats] = useState<AttendanceStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const nim = sessionStorage.getItem('parent_nim');
    const token = sessionStorage.getItem('parent_token');

    if (!nim || !token) {
      router.push('/parent/login');
      return;
    }

    fetchData(nim, token);
  }, [router]);

  const fetchData = async (nim: string, token: string) => {
    try {
      const [studentRes, gradesRes, attendanceRes] = await Promise.all([
        fetch(`/api/parent/student?nim=${nim}&token=${token}`),
        fetch(`/api/parent/grades?nim=${nim}&token=${token}`),
        fetch(`/api/parent/attendance?nim=${nim}&token=${token}`),
      ]);

      if (studentRes.ok) {
        const data = await studentRes.json();
        setStudent(data.data);
      }

      if (gradesRes.ok) {
        const data = await gradesRes.json();
        setGrades(data.data);
      }

      if (attendanceRes.ok) {
        const data = await attendanceRes.json();
        setAttendanceStats(data.data.statistics);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.clear();
    router.push('/parent/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Student Monitoring</h1>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="border-gray-300 hover:bg-gray-50"
          >
            Logout
          </Button>
        </div>

        {student && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Student Profile</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium">{student.profileMahasiswa?.namaLengkap || '-'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">NIM</p>
                <p className="font-medium">{student.profileMahasiswa?.nim || '-'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Program</p>
                <p className="font-medium">
                  {student.profileMahasiswa?.prodi?.jenjang && student.profileMahasiswa?.prodi?.nama
                    ? `${student.profileMahasiswa.prodi.jenjang} - ${student.profileMahasiswa.prodi.nama}`
                    : '-'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Semester</p>
                <p className="font-medium">{student.profileMahasiswa?.semester || '-'}</p>
              </div>
            </div>
          </div>
        )}

        {attendanceStats && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Attendance Summary</h2>
            <div className="grid grid-cols-5 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold">{attendanceStats.total}</p>
                <p className="text-sm text-gray-500">Total</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{attendanceStats.hadir}</p>
                <p className="text-sm text-gray-500">Present</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{attendanceStats.sakit}</p>
                <p className="text-sm text-gray-500">Sick</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-600">{attendanceStats.izin}</p>
                <p className="text-sm text-gray-500">Permission</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{attendanceStats.alfa}</p>
                <p className="text-sm text-gray-500">Absent</p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Recent Grades</h2>
          <div className="space-y-3">
            {grades.slice(0, 10).map((grade, index) => (
              <div key={index} className="flex justify-between items-center border-b pb-2">
                <div>
                  <p className="font-medium">{grade.mataKuliah.nama}</p>
                  <p className="text-sm text-gray-500">{grade.jenisAsesmen}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{grade.nilai}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(grade.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
            {grades.length === 0 && (
              <p className="text-center text-gray-500">No grades available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
