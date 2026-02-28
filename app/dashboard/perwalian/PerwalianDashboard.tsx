'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getIdNumber } from '@/lib/profile-utils'

type Summary = {
  totalSiswa: number
  siswaPerluPerhatian: number
  totalCatatanBulanIni: number
}

type Siswa = {
  id: string
  role: 'ADMIN' | 'KARYAWAN' | 'MAHASISWA' | 'GURU'
  email: string
  nip: string
  namaLengkap: string
  jenisKelamin: string | null
  summary: {
    avgNilai: number | null
    persenKehadiran: number | null
    totalNilai: number
    totalPresensi: number
  }
  profile?: {
    nim?: string | null
    nip?: string | null
  }
}

export default function PerwalianDashboard() {
  const router = useRouter()
  const [summary, setSummary] = useState<Summary | null>(null)
  const [siswa, setSiswa] = useState<Siswa[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch combined dashboard data in one request
      const response = await fetch('/api/perwalian/dashboard')
      const result = await response.json()
      
      if (result.success) {
        setSummary(result.data.summary)
        setSiswa(result.data.siswa)
      } else {
        setError(result.message)
      }
    } catch (error) {
      setError('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (siswa: Siswa) => {
    const kehadiran = siswa.summary.persenKehadiran || 0
    const nilai = siswa.summary.avgNilai || 0

    if (kehadiran >= 80 && nilai >= 75) {
      return 'bg-green-50 border-green-200'
    } else if (kehadiran >= 60 && nilai >= 60) {
      return 'bg-yellow-50 border-yellow-200'
    } else {
      return 'bg-red-50 border-red-200'
    }
  }

  const getStatusBadge = (siswa: Siswa) => {
    const kehadiran = siswa.summary.persenKehadiran || 0
    const nilai = siswa.summary.avgNilai || 0

    if (kehadiran >= 80 && nilai >= 75) {
      return <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">Baik</span>
    } else if (kehadiran >= 60 && nilai >= 60) {
      return <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded">Perlu Perhatian</span>
    } else {
      return <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded">Perlu Tindakan</span>
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Summary Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
              </CardHeader>
              <CardContent>
                <div className="h-10 bg-gray-200 rounded w-16 animate-pulse"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions Skeleton */}
        <Card>
          <CardHeader>
            <div className="h-6 bg-gray-200 rounded w-24 animate-pulse"></div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
              <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
            </div>
          </CardContent>
        </Card>

        {/* Siswa List Skeleton */}
        <Card>
          <CardHeader>
            <div className="h-6 bg-gray-200 rounded w-32 animate-pulse"></div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border rounded-lg p-4 bg-gray-50">
                  <div className="h-6 bg-gray-200 rounded w-48 mb-2 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-64 mb-3 animate-pulse"></div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    {[1, 2, 3, 4].map((j) => (
                      <div key={j} className="bg-white p-2 rounded">
                        <div className="h-3 bg-gray-200 rounded w-16 mb-1 animate-pulse"></div>
                        <div className="h-6 bg-gray-200 rounded w-12 animate-pulse"></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 bg-gray-200 rounded w-24 animate-pulse"></div>
                    <div className="h-8 bg-gray-200 rounded w-24 animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-8">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            {error.includes('bukan wali kelas') && (
              <p className="text-sm text-gray-600">
                Anda belum ditunjuk sebagai wali kelas. Hubungi admin untuk informasi lebih lanjut.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Siswa Perwalian
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">
                {summary.totalSiswa}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Siswa Perlu Perhatian
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-yellow-600">
                {summary.siswaPerluPerhatian}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Catatan Bulan Ini
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">
                {summary.totalCatatanBulanIni}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Aksi Cepat</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => router.push('/dashboard/perwalian/catatan')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Tambah Catatan
            </Button>
            <Button
              onClick={() => router.push('/dashboard/perwalian/laporan')}
              variant="secondary"
            >
              Lihat Laporan
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Siswa List */}
      <Card>
        <CardHeader>
          <CardTitle>Siswa Perwalian</CardTitle>
        </CardHeader>
        <CardContent>
          {siswa.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              Belum ada siswa perwalian
            </p>
          ) : (
            <div className="space-y-3">
              {siswa.map((s) => (
                <div
                  key={s.id}
                  className={`border rounded-lg p-4 ${getStatusColor(s)}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{s.namaLengkap}</h3>
                        {getStatusBadge(s)}
                      </div>
                      <p className="text-sm text-gray-600">
                        {s.nip} • {s.email}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Avg Nilai</p>
                      <p className="text-lg font-bold">
                        {s.summary.avgNilai?.toFixed(1) || '-'}
                      </p>
                    </div>
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Kehadiran</p>
                      <p className="text-lg font-bold">
                        {s.summary.persenKehadiran !== null
                          ? `${s.summary.persenKehadiran}%`
                          : '-'}
                      </p>
                    </div>
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Total Nilai</p>
                      <p className="text-lg font-bold">
                        {s.summary.totalNilai}
                      </p>
                    </div>
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Total Presensi</p>
                      <p className="text-lg font-bold">
                        {s.summary.totalPresensi}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() =>
                        router.push(`/dashboard/perwalian/siswa/${s.id}`)
                      }
                      variant="secondary"
                    >
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      onClick={() =>
                        router.push(`/dashboard/perwalian/catatan?siswaId=${s.id}`)
                      }
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Add Note
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
