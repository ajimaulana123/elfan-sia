'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type SiswaDetail = {
  id: string
  email: string
  nip: string
  namaLengkap: string
  jenisKelamin: string | null
  tempatLahir: string | null
  tanggalLahir: string | null
  alamat: string | null
  telepon: string | null
}

type Overview = {
  avgNilai: number | null
  persenKehadiran: number | null
  totalNilai: number
  totalPresensi: number
  totalCatatan: number
}

type Nilai = {
  id: string
  mataKuliahNama: string
  jenisAsesmen: string
  nilai: number
  keterangan: string | null
  createdAt: string
}

type Presensi = {
  id: string
  mataKuliahNama: string
  tanggal: string
  status: string
  keterangan: string | null
}

type Catatan = {
  id: string
  kategori: string
  judul: string
  isi: string
  isPublic: boolean
  createdAt: string
}

export default function DetailSiswaPerwalianClient({ siswa_id }: { siswa_id: string }) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'overview' | 'nilai' | 'presensi' | 'catatan'>('overview')
  const [siswa, setSiswa] = useState<SiswaDetail | null>(null)
  const [overview, setOverview] = useState<Overview | null>(null)
  const [nilaiList, setNilaiList] = useState<Nilai[]>([])
  const [presensiList, setPresensiList] = useState<Presensi[]>([])
  const [catatanList, setCatatanList] = useState<Catatan[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchData()
  }, [siswa_id])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch siswa detail & overview
      const overviewRes = await fetch(`/api/perwalian/siswa/${siswa_id}/overview`)
      const overviewData = await overviewRes.json()
      
      if (overviewData.success) {
        setSiswa(overviewData.data.siswa)
        setOverview(overviewData.data.overview)
      } else {
        setError(overviewData.message)
      }
    } catch (error) {
      setError('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  const fetchNilai = async () => {
    try {
      const res = await fetch(`/api/perwalian/siswa/${siswa_id}/nilai`)
      const data = await res.json()
      if (data.success) {
        setNilaiList(data.data)
      }
    } catch (error) {
      console.error('Failed to fetch nilai')
    }
  }

  const fetchPresensi = async () => {
    try {
      const res = await fetch(`/api/perwalian/siswa/${siswa_id}/presensi`)
      const data = await res.json()
      if (data.success) {
        setPresensiList(data.data)
      }
    } catch (error) {
      console.error('Failed to fetch presensi')
    }
  }

  const fetchCatatan = async () => {
    try {
      const res = await fetch(`/api/perwalian/siswa/${siswa_id}/catatan`)
      const data = await res.json()
      if (data.success) {
        setCatatanList(data.data)
      }
    } catch (error) {
      console.error('Failed to fetch catatan')
    }
  }

  useEffect(() => {
    if (activeTab === 'nilai' && nilaiList.length === 0) {
      fetchNilai()
    } else if (activeTab === 'presensi' && presensiList.length === 0) {
      fetchPresensi()
    } else if (activeTab === 'catatan' && catatanList.length === 0) {
      fetchCatatan()
    }
  }, [activeTab])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'HADIR': return 'bg-green-100 text-green-700'
      case 'SAKIT': return 'bg-yellow-100 text-yellow-700'
      case 'IZIN': return 'bg-blue-100 text-blue-700'
      case 'ALFA': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getKategoriColor = (kategori: string) => {
    switch (kategori) {
      case 'Akademik': return 'bg-blue-100 text-blue-700'
      case 'Perilaku': return 'bg-yellow-100 text-yellow-700'
      case 'Kehadiran': return 'bg-green-100 text-green-700'
      case 'Umum': return 'bg-gray-100 text-gray-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-8">
          <p className="text-center text-gray-500">Memuat...</p>
        </CardContent>
      </Card>
    )
  }

  if (error || !siswa) {
    return (
      <Card>
        <CardContent className="p-8">
          <p className="text-center text-red-600">{error || 'Siswa tidak ditemukan'}</p>
          <div className="text-center mt-4">
            <Button onClick={() => router.push('/dashboard/perwalian')} variant="outline">
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button onClick={() => router.push('/dashboard/perwalian')} variant="outline">
          ← Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold">{siswa.namaLengkap}</h1>
          <p className="text-gray-600">{siswa.nip} • {siswa.email}</p>
        </div>
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <CardTitle>Profil Siswa</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">NIP</p>
              <p className="font-medium">{siswa.nip}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium">{siswa.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Jenis Kelamin</p>
              <p className="font-medium">{siswa.jenisKelamin || '-'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Tempat, Tanggal Lahir</p>
              <p className="font-medium">
                {siswa.tempatLahir || '-'}
                {siswa.tanggalLahir && `, ${new Date(siswa.tanggalLahir).toLocaleDateString('id-ID')}`}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Telepon</p>
              <p className="font-medium">{siswa.telepon || '-'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Alamat</p>
              <p className="font-medium">{siswa.alamat || '-'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="border-b">
        <div className="flex gap-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('nilai')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'nilai'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Nilai
          </button>
          <button
            onClick={() => setActiveTab('presensi')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'presensi'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Presensi
          </button>
          <button
            onClick={() => setActiveTab('catatan')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'catatan'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Catatan
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && overview && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Rata-rata Nilai
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">
                {overview.avgNilai?.toFixed(1) || '-'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Dari {overview.totalNilai} nilai
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Kehadiran
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">
                {overview.persenKehadiran !== null ? `${overview.persenKehadiran}%` : '-'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Dari {overview.totalPresensi} pertemuan
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Catatan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-purple-600">
                {overview.totalCatatan}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Catatan wali kelas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              {overview.persenKehadiran !== null && overview.avgNilai !== null ? (
                overview.persenKehadiran >= 80 && overview.avgNilai >= 75 ? (
                  <span className="text-xs px-3 py-2 bg-green-100 text-green-700 rounded inline-block">
                    Baik
                  </span>
                ) : overview.persenKehadiran >= 60 && overview.avgNilai >= 60 ? (
                  <span className="text-xs px-3 py-2 bg-yellow-100 text-yellow-700 rounded inline-block">
                    Perlu Perhatian
                  </span>
                ) : (
                  <span className="text-xs px-3 py-2 bg-red-100 text-red-700 rounded inline-block">
                    Perlu Tindakan
                  </span>
                )
              ) : (
                <span className="text-xs px-3 py-2 bg-gray-100 text-gray-700 rounded inline-block">
                  Data Belum Lengkap
                </span>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'nilai' && (
        <Card>
          <CardHeader>
            <CardTitle>Daftar Nilai</CardTitle>
          </CardHeader>
          <CardContent>
            {nilaiList.length === 0 ? (
              <p className="text-center text-gray-500 py-8">Belum ada data nilai</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Mata Kuliah</th>
                      <th className="text-left p-3">Jenis Asesmen</th>
                      <th className="text-center p-3">Nilai</th>
                      <th className="text-left p-3">Keterangan</th>
                      <th className="text-left p-3">Tanggal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nilaiList.map(nilai => (
                      <tr key={nilai.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">{nilai.mataKuliahNama}</td>
                        <td className="p-3">
                          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                            {nilai.jenisAsesmen}
                          </span>
                        </td>
                        <td className="p-3 text-center font-bold">{nilai.nilai}</td>
                        <td className="p-3 text-sm text-gray-600">{nilai.keterangan || '-'}</td>
                        <td className="p-3 text-sm text-gray-600">
                          {new Date(nilai.createdAt).toLocaleDateString('id-ID')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {activeTab === 'presensi' && (
        <Card>
          <CardHeader>
            <CardTitle>Daftar Presensi</CardTitle>
          </CardHeader>
          <CardContent>
            {presensiList.length === 0 ? (
              <p className="text-center text-gray-500 py-8">Belum ada data presensi</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Mata Kuliah</th>
                      <th className="text-left p-3">Tanggal</th>
                      <th className="text-center p-3">Status</th>
                      <th className="text-left p-3">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {presensiList.map(presensi => (
                      <tr key={presensi.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">{presensi.mataKuliahNama}</td>
                        <td className="p-3">
                          {new Date(presensi.tanggal).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="p-3 text-center">
                          <span className={`text-xs px-2 py-1 rounded ${getStatusColor(presensi.status)}`}>
                            {presensi.status}
                          </span>
                        </td>
                        <td className="p-3 text-sm text-gray-600">{presensi.keterangan || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {activeTab === 'catatan' && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Catatan Wali Kelas</CardTitle>
              <Button
                onClick={() => router.push(`/dashboard/perwalian/catatan?siswaId=${siswa_id}`)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Tambah Catatan
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {catatanList.length === 0 ? (
              <p className="text-center text-gray-500 py-8">Belum ada catatan</p>
            ) : (
              <div className="space-y-4">
                {catatanList.map(catatan => (
                  <div key={catatan.id} className="border rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-1 rounded ${getKategoriColor(catatan.kategori)}`}>
                        {catatan.kategori}
                      </span>
                      {!catatan.isPublic && (
                        <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded">
                          Private
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{catatan.judul}</h3>
                    <p className="text-gray-700 whitespace-pre-wrap mb-2">{catatan.isi}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(catatan.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
