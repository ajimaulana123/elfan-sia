'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type AspekStats = {
  counts: { A: number; B: number; C: number; D: number; E: number }
  percentages: { A: number; B: number; C: number; D: number; E: number }
  total: number
}

type KeaktifanStats = {
  totalHadir: number
  totalSakit: number
  totalIzin: number
  totalTanpaKeterangan: number
  averageHadir: number
  averageSakit: number
  averageIzin: number
  averageTanpaKeterangan: number
}

type StatistikData = {
  tahunAjaran: string
  semester: string
  totalMahasiswa: number
  aspekKepribadianStats: {
    kemandirian: AspekStats
    tanggungJawab: AspekStats
    komunikasi: AspekStats
    berpikirKritis: AspekStats
    keberanian: AspekStats
    kedisiplinan: AspekStats
    adaptasi: AspekStats
    pemecahanMasalah: AspekStats
    inisiatif: AspekStats
    kolaborasi: AspekStats
  }
  aspekAdabStats: {
    adabKepadaAllah: AspekStats
    adabKepadaIlmu: AspekStats
    adabKepadaLingkungan: AspekStats
  }
  keaktifanStats: KeaktifanStats
  mahasiswaDetail: any[]
}

export default function StatistikClient() {
  const [data, setData] = useState<StatistikData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tahunAjaran, setTahunAjaran] = useState('2024/2025')
  const [semester, setSemester] = useState('Ganjil')

  useEffect(() => {
    fetchStatistik()
  }, [tahunAjaran, semester])

  const fetchStatistik = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/laporan/statistik-penilaian?tahunAjaran=${tahunAjaran}&semester=${semester}`)
      const result = await response.json()

      if (result.success) {
        setData(result.data)
      } else {
        setError(result.message)
      }
    } catch (error) {
      setError('Gagal memuat data statistik')
    } finally {
      setLoading(false)
    }
  }

  const renderBarChart = (stats: AspekStats, title: string) => {
    const maxCount = Math.max(...Object.values(stats.counts))
    
    return (
      <div className="mb-6">
        <h4 className="font-semibold mb-3">{title}</h4>
        <div className="space-y-2">
          {(['A', 'B', 'C', 'D', 'E'] as const).map(grade => (
            <div key={grade} className="flex items-center gap-3">
              <span className="w-8 font-medium">{grade}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                <div
                  className={`h-6 rounded-full flex items-center justify-end pr-2 text-white text-sm font-semibold ${
                    grade === 'A' ? 'bg-green-500' :
                    grade === 'B' ? 'bg-blue-500' :
                    grade === 'C' ? 'bg-yellow-500' :
                    grade === 'D' ? 'bg-orange-500' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${stats.percentages[grade]}%` }}
                >
                  {stats.counts[grade] > 0 && `${stats.counts[grade]} (${stats.percentages[grade]}%)`}
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-2">Total: {stats.total} mahasiswa</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8">
            <p className="text-center text-gray-500">Loading...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8">
            <p className="text-center text-red-600">{error}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="space-y-6">
      {/* Header & Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Laporan & Statistik Penilaian Mahasiswa</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-center">
            <div>
              <label className="text-sm font-medium block mb-1">Tahun Ajaran</label>
              <select
                value={tahunAjaran}
                onChange={(e) => setTahunAjaran(e.target.value)}
                className="border rounded px-3 py-2"
              >
                <option value="2024/2025">2024/2025</option>
                <option value="2023/2024">2023/2024</option>
                <option value="2022/2023">2022/2023</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">Semester</label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="border rounded px-3 py-2"
              >
                <option value="Ganjil">Ganjil</option>
                <option value="Genap">Genap</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Total Mahasiswa</p>
            <p className="text-3xl font-bold text-blue-600">{data.totalMahasiswa}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Rata-rata Kehadiran</p>
            <p className="text-3xl font-bold text-green-600">{data.keaktifanStats.averageHadir}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Total Sakit</p>
            <p className="text-3xl font-bold text-yellow-600">{data.keaktifanStats.totalSakit}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Total Tanpa Keterangan</p>
            <p className="text-3xl font-bold text-red-600">{data.keaktifanStats.totalTanpaKeterangan}</p>
          </CardContent>
        </Card>
      </div>

      {/* Aspek Kepribadian Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Statistik Aspek Kepribadian</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {renderBarChart(data.aspekKepribadianStats.kemandirian, '1. Kemandirian')}
            {renderBarChart(data.aspekKepribadianStats.tanggungJawab, '2. Tanggung Jawab')}
            {renderBarChart(data.aspekKepribadianStats.komunikasi, '3. Komunikasi')}
            {renderBarChart(data.aspekKepribadianStats.berpikirKritis, '4. Berpikir Kritis')}
            {renderBarChart(data.aspekKepribadianStats.keberanian, '5. Keberanian')}
            {renderBarChart(data.aspekKepribadianStats.kedisiplinan, '6. Kedisiplinan')}
            {renderBarChart(data.aspekKepribadianStats.adaptasi, '7. Adaptasi')}
            {renderBarChart(data.aspekKepribadianStats.pemecahanMasalah, '8. Pemecahan Masalah')}
            {renderBarChart(data.aspekKepribadianStats.inisiatif, '9. Inisiatif')}
            {renderBarChart(data.aspekKepribadianStats.kolaborasi, '10. Kolaborasi')}
          </div>
        </CardContent>
      </Card>

      {/* Aspek Adab Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Statistik Aspek Adab</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {renderBarChart(data.aspekAdabStats.adabKepadaAllah, 'Adab Kepada Allah & Rasul-Nya')}
            {renderBarChart(data.aspekAdabStats.adabKepadaIlmu, 'Adab Kepada Ilmu & Guru')}
            {renderBarChart(data.aspekAdabStats.adabKepadaLingkungan, 'Adab Kepada Lingkungan')}
          </div>
        </CardContent>
      </Card>

      {/* Keaktifan Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Statistik Keaktifan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Total Hadir</p>
              <p className="text-2xl font-bold text-green-600">{data.keaktifanStats.totalHadir}</p>
              <p className="text-xs text-gray-500">Avg: {data.keaktifanStats.averageHadir}/mahasiswa</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm text-gray-600">Total Sakit</p>
              <p className="text-2xl font-bold text-yellow-600">{data.keaktifanStats.totalSakit}</p>
              <p className="text-xs text-gray-500">Avg: {data.keaktifanStats.averageSakit}/mahasiswa</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Total Izin</p>
              <p className="text-2xl font-bold text-blue-600">{data.keaktifanStats.totalIzin}</p>
              <p className="text-xs text-gray-500">Avg: {data.keaktifanStats.averageIzin}/mahasiswa</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-sm text-gray-600">Total Tanpa Keterangan</p>
              <p className="text-2xl font-bold text-red-600">{data.keaktifanStats.totalTanpaKeterangan}</p>
              <p className="text-xs text-gray-500">Avg: {data.keaktifanStats.averageTanpaKeterangan}/mahasiswa</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detail Mahasiswa Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detail Penilaian per Mahasiswa</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-2 px-4">No</th>
                  <th className="text-left py-2 px-4">Nama Mahasiswa</th>
                  <th className="text-center py-2 px-4">NIM</th>
                  <th className="text-center py-2 px-4">Kemandirian</th>
                  <th className="text-center py-2 px-4">Tanggung Jawab</th>
                  <th className="text-center py-2 px-4">Komunikasi</th>
                  <th className="text-center py-2 px-4">Adab Allah</th>
                  <th className="text-center py-2 px-4">Adab Ilmu</th>
                  <th className="text-center py-2 px-4">Adab Lingkungan</th>
                  <th className="text-center py-2 px-4">Last Update</th>
                </tr>
              </thead>
              <tbody>
                {data.mahasiswaDetail.map((mhs, idx) => (
                  <tr key={mhs.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 px-4">{idx + 1}</td>
                    <td className="py-2 px-4">{mhs.siswaNama}</td>
                    <td className="py-2 px-4 text-center">{mhs.siswaNim || '-'}</td>
                    <td className="py-2 px-4 text-center">
                      <span className={`px-2 py-1 rounded font-semibold ${
                        mhs.aspekKepribadian.kemandirian === 'A' ? 'bg-green-100 text-green-700' :
                        mhs.aspekKepribadian.kemandirian === 'B' ? 'bg-blue-100 text-blue-700' :
                        mhs.aspekKepribadian.kemandirian === 'C' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {mhs.aspekKepribadian.kemandirian || '-'}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className={`px-2 py-1 rounded font-semibold ${
                        mhs.aspekKepribadian.tanggungJawab === 'A' ? 'bg-green-100 text-green-700' :
                        mhs.aspekKepribadian.tanggungJawab === 'B' ? 'bg-blue-100 text-blue-700' :
                        mhs.aspekKepribadian.tanggungJawab === 'C' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {mhs.aspekKepribadian.tanggungJawab || '-'}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className={`px-2 py-1 rounded font-semibold ${
                        mhs.aspekKepribadian.komunikasi === 'A' ? 'bg-green-100 text-green-700' :
                        mhs.aspekKepribadian.komunikasi === 'B' ? 'bg-blue-100 text-blue-700' :
                        mhs.aspekKepribadian.komunikasi === 'C' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {mhs.aspekKepribadian.komunikasi || '-'}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className={`px-2 py-1 rounded font-semibold ${
                        mhs.aspekAdab.adabKepadaAllah === 'A' ? 'bg-green-100 text-green-700' :
                        mhs.aspekAdab.adabKepadaAllah === 'B' ? 'bg-blue-100 text-blue-700' :
                        mhs.aspekAdab.adabKepadaAllah === 'C' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {mhs.aspekAdab.adabKepadaAllah || '-'}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className={`px-2 py-1 rounded font-semibold ${
                        mhs.aspekAdab.adabKepadaIlmu === 'A' ? 'bg-green-100 text-green-700' :
                        mhs.aspekAdab.adabKepadaIlmu === 'B' ? 'bg-blue-100 text-blue-700' :
                        mhs.aspekAdab.adabKepadaIlmu === 'C' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {mhs.aspekAdab.adabKepadaIlmu || '-'}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className={`px-2 py-1 rounded font-semibold ${
                        mhs.aspekAdab.adabKepadaLingkungan === 'A' ? 'bg-green-100 text-green-700' :
                        mhs.aspekAdab.adabKepadaLingkungan === 'B' ? 'bg-blue-100 text-blue-700' :
                        mhs.aspekAdab.adabKepadaLingkungan === 'C' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {mhs.aspekAdab.adabKepadaLingkungan || '-'}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center text-sm text-gray-600">
                      {new Date(mhs.updatedAt).toLocaleDateString('id-ID')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
