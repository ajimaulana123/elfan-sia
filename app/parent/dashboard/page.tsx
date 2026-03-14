'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface StudentData {
  id: string;
  email: string;
  profile_mahasiswa: {
    nim: string;
    namaLengkap: string;
    telepon: string | null;
    jenisKelamin: 'LAKI_LAKI' | 'PEREMPUAN' | null;
    tempatLahir: string | null;
    tanggalLahir: string | null;
    angkatanString: string | null;
    semester: number | null;
    statusMahasiswa: 'AKTIF' | 'CUTI' | 'LULUS' | 'DO' | 'KELUAR' | null;
    fotoProfil: string | null;
    alamat: string | null;
    prodis: {
      nama: string;
      jenjang: string;
    } | null;
  } | null;
}

interface GradeData {
  id: string;
  jenisAsesmen: 'FORMATIF' | 'KOMPETENSI' | 'PORTOFOLIO';
  nilai: number;
  keterangan: string | null;
  createdAt: string;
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

interface AttendanceStats {
  total: number;
  hadir: number;
  sakit: number;
  izin: number;
  alfa: number;
}

export default function ParentDashboard() {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [student, setStudent] = useState<StudentData | null>(null);
  const [loading, setLoading] = useState(true);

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

    fetchData(nim, token);
  }, [isHydrated, router]);

  const fetchData = async (nim: string, token: string) => {
    try {
      const studentRes = await fetch(`/api/parent/student?nim=${nim}&token=${token}`);

      if (studentRes.ok) {
        const data = await studentRes.json();
        setStudent(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };



  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-12 w-12 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-white rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <img src="/logo.png" alt="Elfan AI Academy" className="w-14 h-14 relative z-10 bg-white rounded-xl p-2 shadow-lg" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-wide">ELFAN AI ACADEMY</h1>
                <p className="text-sm text-blue-100 flex items-center gap-2 mt-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  Parent Portal
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                sessionStorage.clear();
                router.push('/parent/login');
              }}
              className="px-6 py-2.5 bg-white text-red-600 hover:bg-red-50 rounded-lg text-sm font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
          <nav className="flex gap-2 border-t border-white/20 pt-4">
            <button 
              onClick={() => router.push('/parent/dashboard')}
              className="px-6 py-2.5 bg-white text-blue-600 rounded-lg font-semibold shadow-lg transition-all"
            >
              Profil
            </button>
            <button 
              onClick={() => router.push('/parent/nilai')}
              className="px-6 py-2.5 text-white hover:bg-white/10 rounded-lg font-medium transition-all"
            >
              KHS
            </button>
            <button 
              onClick={() => router.push('/parent/presensi')}
              className="px-6 py-2.5 text-white hover:bg-white/10 rounded-lg font-medium transition-all"
            >
              Presensi
            </button>
            <button 
              onClick={() => router.push('/parent/transkrip')}
              className="px-6 py-2.5 text-white hover:bg-white/10 rounded-lg font-medium transition-all"
            >
              Transkrip
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {student && (
          <div className="backdrop-blur-sm bg-white/90 rounded-2xl shadow-2xl overflow-hidden border-0 animate-slideUp">
            {/* Title Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 py-8 px-8">
              <div className="flex items-center justify-center gap-3">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <h2 className="text-3xl font-bold text-white">Profil Mahasiswa</h2>
              </div>
            </div>

            {/* Content Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
              {/* Left Column - Student Information */}
              <div className="lg:col-span-2 space-y-1">
                <InfoRow label="Nama" value={student.profile_mahasiswa?.namaLengkap || '-'} />
                <InfoRow label="NIM" value={student.profile_mahasiswa?.nim || '-'} />
                <InfoRow 
                  label="Jenis Kelamin" 
                  value={student.profile_mahasiswa?.jenisKelamin === 'PEREMPUAN' ? 'Perempuan' : student.profile_mahasiswa?.jenisKelamin === 'LAKI_LAKI' ? 'Laki-laki' : '-'} 
                />
                <InfoRow 
                  label="Tempat/Tanggal Lahir" 
                  value={student.profile_mahasiswa?.tempatLahir && student.profile_mahasiswa?.tanggalLahir 
                    ? `${student.profile_mahasiswa.tempatLahir}, ${new Date(student.profile_mahasiswa.tanggalLahir).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}` 
                    : '-'} 
                />
                <InfoRow label="Alamat" value={student.profile_mahasiswa?.alamat || '-'} />
                <InfoRow label="Telepon" value={student.profile_mahasiswa?.telepon || '-'} />
                <InfoRow 
                  label="Program Studi" 
                  value={student.profile_mahasiswa?.prodis ? `${student.profile_mahasiswa.prodis.nama} (${student.profile_mahasiswa.prodis.jenjang})` : '-'} 
                />
                <InfoRow 
                  label="Angkatan" 
                  value={student.profile_mahasiswa?.angkatanString || '-'} 
                />
                <InfoRow 
                  label="Semester" 
                  value={student.profile_mahasiswa?.semester ? `Semester ${student.profile_mahasiswa.semester}` : '-'} 
                />
                <InfoRow 
                  label="Status Akademik" 
                  value={student.profile_mahasiswa?.statusMahasiswa || 'AKTIF'} 
                />
              </div>

              {/* Right Column - Photo */}
              <div className="lg:col-span-1 flex flex-col items-center">
                <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-300">
                  {student.profile_mahasiswa?.fotoProfil ? (
                    <Image 
                      src={student.profile_mahasiswa.fotoProfil} 
                      alt="Student Photo"
                      width={400}
                      height={500}
                      className="w-full h-auto object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[4/5] bg-gradient-to-br from-blue-100 to-indigo-100 flex flex-col items-center justify-center">
                      <svg className="w-24 h-24 text-blue-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span className="text-blue-400 text-lg font-medium">No Photo</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper component for info rows
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center border-b border-gray-100 py-4 hover:bg-blue-50 transition-colors rounded-lg px-4 group">
      <div className="w-2/5 text-gray-600 font-semibold flex items-center gap-2">
        <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-125 transition-transform"></div>
        {label}
      </div>
      <div className="w-3/5 text-gray-900 font-medium">: {value}</div>
    </div>
  );
}
