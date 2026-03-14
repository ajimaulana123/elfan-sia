'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getIdNumber } from '@/lib/profile-utils'

type Nilai = {
  id: string
  jenisAsesmen: 'FORMATIF' | 'KOMPETENSI' | 'PORTOFOLIO'
  nilai: number
  keterangan: string | null
  createdAt: string
}

type Presensi = {
  id: string
  status: 'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA'
  tanggal: string
}

type Siswa = {
  id: string
  role: 'ADMIN' | 'KARYAWAN' | 'MAHASISWA' | 'GURU'
  email: string
  profileMahasiswa?: {
    namaLengkap: string | null
    nip: string | null
    nim: string | null
    deskripsiCapaian?: string | null
  } | null
  profile?: {
    namaLengkap: string | null
    nip: string | null
    nim: string | null
    deskripsiCapaian?: string | null
  } | null
}

type SiswaWithNilaiData = Siswa & {
  nilaiList: Nilai[]
  rataRata: number | null
  deskripsiCapaian: string | null
  presensiStats: {
    hadir: number
    sakit: number
    izin: number
    alfa: number
  }
}

type Props = {
  mataKuliahId: string
  siswaList: Siswa[]
  onInputNilai: (siswa_id: string) => void
}

export default function SiswaWithNilai({ mataKuliahId, siswaList, onInputNilai }: Props) {
  const [siswaWithNilai, setSiswaWithNilai] = useState<SiswaWithNilaiData[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchAllData()
  }, [mataKuliahId, siswaList])

  const fetchAllData = async () => {
    setLoading(true)
    try {
      const [nilaiRes, presensiRes, deskripsiRes] = await Promise.all([
        fetch(`/api/nilai?mataKuliahId=${mataKuliahId}`),
        fetch(`/api/presensi?mataKuliahId=${mataKuliahId}`),
        fetch(`/api/deskripsi-capaian?mataKuliahId=${mataKuliahId}`),
      ])

      const nilaiData = await nilaiRes.json()
      const presensiData = await presensiRes.json()
      const deskripsiData = await deskripsiRes.json()

      // Group nilai by siswaId
      const nilaiGrouped = Array.isArray(nilaiData) ? nilaiData.reduce((acc: any, nilai: any) => {
        const siswaId = nilai.siswa?.id || nilai.siswaId
        if (!siswaId) return acc
        
        if (!acc[siswaId]) {
          acc[siswaId] = []
        }
        acc[siswaId].push({
          id: nilai.id,
          jenisAsesmen: nilai.jenisAsesmen,
          nilai: nilai.nilai,
          keterangan: nilai.keterangan,
          createdAt: nilai.createdAt,
        })
        return acc
      }, {}) : {}

      // Group presensi by siswaId and count status
      const presensiGrouped = Array.isArray(presensiData) ? presensiData.reduce((acc: any, presensi: any) => {
        const siswaId = presensi.siswa?.id || presensi.siswaId
        if (!siswaId) return acc
        
        if (!acc[siswaId]) {
          acc[siswaId] = {
            hadir: 0,
            sakit: 0,
            izin: 0,
            alfa: 0,
          }
        }
        const status = presensi.status.toLowerCase()
        if (acc[siswaId][status] !== undefined) {
          acc[siswaId][status]++
        }
        return acc
      }, {}) : {}

      // Group deskripsi by siswaId
      const deskripsiGrouped = Array.isArray(deskripsiData) ? deskripsiData.reduce((acc: any, desk: any) => {
        const siswaId = desk.siswa?.id || desk.siswaId
        if (!siswaId) return acc
        acc[siswaId] = desk.deskripsi
        return acc
      }, {}) : {}

      // Combine all data
      const combinedData = siswaList.map((siswa) => {
        const nilaiList = nilaiGrouped[siswa.id] || []
        const rataRata = nilaiList.length > 0
          ? nilaiList.reduce((sum: number, n: Nilai) => sum + n.nilai, 0) / nilaiList.length
          : null
        const presensiStats = presensiGrouped[siswa.id] || {
          hadir: 0,
          sakit: 0,
          izin: 0,
          alfa: 0,
        }
        const deskripsiCapaian = deskripsiGrouped[siswa.id] || null

        return {
          ...siswa,
          nilaiList,
          rataRata,
          deskripsiCapaian,
          presensiStats,
        }
      })

      setSiswaWithNilai(combinedData)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getSiswaName = (siswa: Siswa) => {
    return siswa.profileMahasiswa?.namaLengkap || siswa.profile?.namaLengkap || siswa.email
  }

  const getJenisAsesmenBadge = (jenis: string) => {
    const colors: Record<string, string> = {
      FORMATIF: 'bg-blue-100 text-blue-800',
      KOMPETENSI: 'bg-green-100 text-green-800',
      PORTOFOLIO: 'bg-purple-100 text-purple-800',
    }
    const labels: Record<string, string> = {
      FORMATIF: 'F',
      KOMPETENSI: 'K',
      PORTOFOLIO: 'P',
    }
    return (
      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${colors[jenis]}`}>
        {labels[jenis]}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="text-center py-8 text-gray-500">
        Memuat data siswa dan nilai...
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1">
            <h4 className="font-semibold text-blue-900 mb-1">Daftar Siswa & Nilai</h4>
            <p className="text-sm text-blue-800">
              Berikut adalah daftar semua mahasiswa dengan nilai yang sudah diinput.
              Badge menunjukkan jenis asesmen: F (Formatif), K (Kompetensi), P (Portofolio).
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-300">
              <th className="text-center py-3 px-3 text-sm font-semibold text-gray-700 border-r">NIM</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 border-r">Nama Siswa</th>
              <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 border-r">Nilai yang Sudah Diinput</th>
              <th className="text-center py-3 px-3 text-sm font-semibold text-gray-700 border-r">Rata-rata</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 border-r">Deskripsi Capaian</th>
              <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700" colSpan={4}>Rekap Presensi</th>
            </tr>
            <tr className="bg-gray-50 border-b">
              <th colSpan={5} className="border-r"></th>
              <th className="text-center py-2 px-3 text-xs font-semibold text-green-700 bg-green-50 border-r">Hadir</th>
              <th className="text-center py-2 px-3 text-xs font-semibold text-yellow-700 bg-yellow-50 border-r">Sakit</th>
              <th className="text-center py-2 px-3 text-xs font-semibold text-blue-700 bg-blue-50 border-r">Izin</th>
              <th className="text-center py-2 px-3 text-xs font-semibold text-red-700 bg-red-50">Alfa</th>
            </tr>
          </thead>
          <tbody>
            {siswaWithNilai.length === 0 ? (
              <tr>
                <td colSpan={9} className="text-center py-8 text-gray-500">
                  Belum ada siswa terdaftar
                </td>
              </tr>
            ) : (
              siswaWithNilai.map((siswa) => (
                <tr key={siswa.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-3 text-center text-sm border-r">{getIdNumber(siswa)}</td>
                  <td className="py-3 px-4 font-medium text-sm border-r">{getSiswaName(siswa)}</td>
                  <td className="py-3 px-4 border-r">
                    {siswa.nilaiList.length === 0 ? (
                      <div className="text-left">
                        <span className="text-gray-400 text-sm">Belum ada nilai</span>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1.5">
                        {siswa.nilaiList.map((nilai) => (
                          <div key={nilai.id} className="flex items-center gap-2">
                            {getJenisAsesmenBadge(nilai.jenisAsesmen)}
                            <span className="text-sm font-semibold text-gray-700">{nilai.nilai}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center border-r">
                    {siswa.rataRata !== null ? (
                      <span className="font-bold text-lg text-gray-800">
                        {siswa.rataRata.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="py-3 px-4 border-r max-w-md">
                    <span className="text-sm text-gray-700 leading-relaxed">
                      {siswa.deskripsiCapaian || '-'}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center border-r bg-green-50">
                    <span className="inline-block px-3 py-1.5 bg-green-600 text-white rounded-md font-bold text-sm min-w-[2.5rem]">
                      {siswa.presensiStats.hadir}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center border-r bg-yellow-50">
                    <span className="inline-block px-3 py-1.5 bg-yellow-600 text-white rounded-md font-bold text-sm min-w-[2.5rem]">
                      {siswa.presensiStats.sakit}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center border-r bg-blue-50">
                    <span className="inline-block px-3 py-1.5 bg-blue-600 text-white rounded-md font-bold text-sm min-w-[2.5rem]">
                      {siswa.presensiStats.izin}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center bg-red-50">
                    <span className="inline-block px-3 py-1.5 bg-red-600 text-white rounded-md font-bold text-sm min-w-[2.5rem]">
                      {siswa.presensiStats.alfa}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
