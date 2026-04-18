import prisma from '@/lib/prisma'

interface MahasiswaDashboardProps {
  session: {
    userId: string
    email: string
    role: string
    name?: string
  }
}

export default async function MahasiswaDashboard({ session }: MahasiswaDashboardProps) {
  // Fetch mahasiswa profile and data
  const [profile, nilaiData, presensiData, catatanWali] = await Promise.all([
    prisma.profile_mahasiswa.findUnique({
      where: { userId: session.userId },
      select: {
        nim: true,
        namaLengkap: true,
        jenisKelamin: true,
        tempatLahir: true,
        tanggalLahir: true,
        prodis: {
          select: {
            nama: true,
          },
        },
        angkatan: {
          select: {
            tahun: true,
          },
        },
      },
    }),
    prisma.nilai.findMany({
      where: {
        siswaId: session.userId,
        deletedAt: null,
      },
      select: {
        nilai: true,
        jenisAsesmen: true,
        mata_kuliah: {
          select: {
            nama: true,
            sks: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 5,
    }),
    prisma.presensi.groupBy({
      by: ['status'],
      where: {
        siswaId: session.userId,
        deletedAt: null,
      },
      _count: true,
    }),
    prisma.catatan_wali_kelas.findMany({
      where: {
        siswaId: session.userId,
        deletedAt: null,
      },
      select: {
        id: true,
        judul: true,
        isi: true,
        kategori: true,
        createdAt: true,
        users_catatan_wali_kelas_guruWaliIdTousers: {
          select: {
            profile_staff: {
              select: {
                namaLengkap: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 3,
    }),
  ])

  // Calculate statistics
  const avgNilai = nilaiData.length > 0
    ? nilaiData.reduce((sum, n) => sum + n.nilai, 0) / nilaiData.length
    : 0

  const totalPresensi = presensiData.reduce((sum, p) => sum + p._count, 0)
  const hadirCount = presensiData.find(p => p.status === 'HADIR')?._count || 0
  const persenKehadiran = totalPresensi > 0 ? (hadirCount / totalPresensi) * 100 : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Selamat Datang, {profile?.namaLengkap || 'Mahasiswa'}! 👋
            </h1>
            <p className="text-purple-100 text-lg">
              {profile?.prodis?.nama || 'Program Studi'} - Angkatan {profile?.angkatan?.tahun || '-'}
            </p>
            {profile?.nim && (
              <p className="text-purple-100 text-sm mt-1 font-mono">NIM: {profile.nim}</p>
            )}
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-50 text-blue-600 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                {avgNilai.toFixed(2)}
              </div>
            </div>
            <h3 className="text-gray-600 font-semibold text-sm">Rata-rata Nilai</h3>
          </div>
          <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-50 text-green-600 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className={`bg-gradient-to-r ${persenKehadiran >= 80 ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600'} text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg`}>
                {persenKehadiran.toFixed(0)}%
              </div>
            </div>
            <h3 className="text-gray-600 font-semibold text-sm">Persentase Kehadiran</h3>
          </div>
          <div className={`h-1 bg-gradient-to-r ${persenKehadiran >= 80 ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600'}`}></div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-50 text-purple-600 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                {nilaiData.length}
              </div>
            </div>
            <h3 className="text-gray-600 font-semibold text-sm">Total Mata Kuliah</h3>
          </div>
          <div className="h-1 bg-gradient-to-r from-purple-500 to-purple-600"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Grades */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Nilai Terbaru
            </h2>
          </div>
          <div className="p-6">
            {nilaiData.length === 0 ? (
              <div className="text-center py-8">
                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-500 font-medium">Belum ada nilai</p>
              </div>
            ) : (
              <div className="space-y-3">
                {nilaiData.map((nilai, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-r from-slate-50 to-transparent rounded-xl border border-slate-100 hover:border-blue-200 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-semibold text-slate-800">
                          {nilai.mata_kuliah.nama}
                        </p>
                        <p className="text-xs text-slate-500">
                          {nilai.mata_kuliah.sks ? `${nilai.mata_kuliah.sks} SKS` : 'SKS tidak tersedia'} • {nilai.jenisAsesmen}
                        </p>
                      </div>
                      <div className={`px-4 py-2 rounded-lg font-bold text-lg ${
                        nilai.nilai >= 80 ? 'bg-green-100 text-green-700' :
                        nilai.nilai >= 70 ? 'bg-blue-100 text-blue-700' :
                        nilai.nilai >= 60 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {nilai.nilai}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Catatan Wali */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Catatan Dosen Wali
            </h2>
          </div>
          <div className="p-6">
            {catatanWali.length === 0 ? (
              <div className="text-center py-8">
                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-500 font-medium">Belum ada catatan</p>
              </div>
            ) : (
              <div className="space-y-3">
                {catatanWali.map((catatan) => (
                  <div
                    key={catatan.id}
                    className="p-4 bg-gradient-to-r from-purple-50 to-transparent rounded-xl border border-purple-100"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="bg-purple-100 text-purple-600 p-2 rounded-lg">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800">
                          {catatan.users_catatan_wali_kelas_guruWaliIdTousers.profile_staff?.namaLengkap || 'Dosen Wali'}
                        </p>
                        <p className="text-xs text-slate-500">
                          {catatan.createdAt ? new Date(catatan.createdAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          }) : '-'}
                        </p>
                      </div>
                    </div>
                    <div className="pl-11 space-y-2">
                      <p className="text-sm font-semibold text-purple-700">
                        {catatan.judul}
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {catatan.isi}
                      </p>
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded">
                        {catatan.kategori}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-slate-800 mb-1">Informasi Akademik</h3>
            <p className="text-sm text-slate-600">
              Pantau terus perkembangan akademik Anda. Jika ada pertanyaan, hubungi dosen wali atau bagian akademik.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
