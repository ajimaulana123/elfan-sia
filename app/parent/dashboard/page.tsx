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
  const [student, setStudent] = useState<StudentData | null>(null);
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
              className="text-white hover:text-blue-300 transition-colors pb-2 border-b-2 border-blue-400 font-semibold"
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
              className="text-white hover:text-blue-300 transition-colors pb-2 hover:border-b-2 hover:border-blue-400"
            >
              Transkrip
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {student && (
          <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
            {/* Title Section */}
            <div className="bg-black py-6 px-8">
              <h2 className="text-3xl font-bold text-center text-blue-400">Student Profile</h2>
            </div>

            {/* Content Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
              {/* Left Column - Student Information */}
              <div className="lg:col-span-2 space-y-3">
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
              <div className="lg:col-span-1 flex flex-col items-center space-y-6">
                <div className="w-full max-w-sm bg-blue-400 rounded-lg overflow-hidden shadow-lg">
                  {student.profile_mahasiswa?.fotoProfil ? (
                    <Image 
                      src={student.profile_mahasiswa.fotoProfil} 
                      alt="Student Photo"
                      width={400}
                      height={500}
                      className="w-full h-auto object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[4/5] bg-blue-300 flex items-center justify-center">
                      <span className="text-blue-600 text-lg">No Photo</span>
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
    <div className="flex border-b border-gray-700 py-3 hover:bg-gray-750 transition-colors">
      <div className="w-2/5 text-gray-400 font-medium">{label}</div>
      <div className="w-3/5 text-white font-medium">: {value}</div>
    </div>
  );
}
