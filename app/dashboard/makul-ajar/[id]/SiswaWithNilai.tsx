'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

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
  email: string
  profile: {
    namaLengkap: string | null
    nip: string | null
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
  onInputNilai: (siswaId: string) => void
}

export default function SiswaWithNilai({ mataKuliahId, siswaList, onInputNilai }: Props) {
  const [siswaWithNilai, setSiswaWithNilai] = useState<SiswaWithNilaiData[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchNilaiData()
    fetchPresensiData()
  }, [mataKuliahId, siswaList])

  const fetchNilaiData = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/nilai?mataKuliahId=${mataKuliahId}`)
      const nilaiData = await response.json()

      if (response.ok && Array.isArray(nilaiData)) {
        // Group nilai by siswaId
        const nilaiGrouped = nilaiData.reduce((acc: any, nilai: any) => {
          if (!acc[nilai.siswaId]) {
            acc[nilai.siswaId] = []
          }
          acc[nilai.siswaId].push({
            id: nilai.id,
            jenisAsesmen: nilai.jenisAsesmen,
            nilai: nilai.nilai,
            keterangan: nilai.keterangan,
            createdAt: nilai.createdAt,
          })
          return acc
        }, {})

        updateSiswaData(nilaiGrouped, null)
      }
    } catch (error) {
      console.error('Error fetching nilai data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchPresensiData = async () => {
    try {
      const response = await fetch(`/api/presensi?mataKuliahId=${mataKuliahId}`)
      const presensiData = await response.json()

      if (response.ok && Array.isArray(presensiData)) {
        // Group presensi by siswaId and count status
        const presensiGrouped = presensiData.reduce((acc: any, presensi: any) => {
          if (!acc[presensi.siswaId]) {
            acc[presensi.siswaId] = {
              hadir: 0,
              sakit: 0,
              izin: 0,
              alfa: 0,
            }
          }
          const status = presensi.status.toLowerCase()
          acc[presensi.siswaId][status]++
          return acc
        }, {})

        updateSiswaData(null, presensiGrouped)
      }
    } catch (error) {
      console.error('Error fetching presensi data:', error)
    }
  }

  const updateSiswaData = (nilaiGrouped: any, presensiGrouped: any) => {
    setSiswaWithNilai((prev) => {
      // If this is the first call, create new array
      if (prev.length === 0) {
        return siswaList.map((siswa) => {
          const nilaiList = nilaiGrouped?.[siswa.id] || []
          const rataRata = nilaiList.length > 0
            ? nilaiList.reduce((sum: number, n: Nilai) => sum + n.nilai, 0) / nilaiList.length
            : null
          const presensiStats = presensiGrouped?.[siswa.id] || {
            hadir: 0,
            sakit: 0,
            izin: 0,
            alfa: 0,
          }

          return {
            ...siswa,
            nilaiList,
            rataRata,
            deskripsiCapaian: siswa.profile?.deskripsiCapaian || null,
            presensiStats,
          }
        })
      }

      // Update existing array
      return prev.map((siswa) => {
        const updates: any = {}
        
        if (nilaiGrouped) {
          const nilaiList = nilaiGrouped[siswa.id] || []
          updates.nilaiList = nilaiList
          updates.rataRata = nilaiList.length > 0
            ? nilaiList.reduce((sum: number, n: Nilai) => sum + n.nilai, 0) / nilaiList.length
            : null
        }

        if (presensiGrouped) {
          updates.presensiStats = presensiGrouped[siswa.id] || {
            hadir: 0,
            sakit: 0,
            izin: 0,
            alfa: 0,
          }
        }

        return {
          ...siswa,
          deskripsiCapaian: siswa.profile?.deskripsiCapaian || null,
          ...updates,
        }
      })
    })
  }

  const getSiswaName = (siswa: Siswa) => {
    return siswa.profile?.namaLengkap || siswa.email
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

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">NIM</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Nama Siswa</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Nilai yang Sudah Diinput</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Rata-rata</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Deskripsi Capaian</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-600" colSpan={4}>Rekap Presensi</th>
            </tr>
            <tr className="border-b bg-gray-50">
              <th colSpan={5}></th>
              <th className="text-center py-2 px-2 text-xs font-medium text-green-700 bg-green-50">Hadir</th>
              <th className="text-center py-2 px-2 text-xs font-medium text-yellow-700 bg-yellow-50">Sakit</th>
              <th className="text-center py-2 px-2 text-xs font-medium text-blue-700 bg-blue-50">Izin</th>
              <th className="text-center py-2 px-2 text-xs font-medium text-red-700 bg-red-50">Alfa</th>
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
                <tr key={siswa.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{siswa.profile?.nip || '-'}</td>
                  <td className="py-3 px-4 font-medium">{getSiswaName(siswa)}</td>
                  <td className="py-3 px-4">
                    {siswa.nilaiList.length === 0 ? (
                      <span className="text-gray-400 text-sm">Belum ada nilai</span>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {siswa.nilaiList.map((nilai) => (
                          <div key={nilai.id} className="flex items-center gap-1">
                            {getJenisAsesmenBadge(nilai.jenisAsesmen)}
                            <span className="text-sm font-semibold">{nilai.nilai}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {siswa.rataRata !== null ? (
                      <span className="font-semibold text-lg">
                        {siswa.rataRata.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-600 italic">
                      {siswa.deskripsiCapaian || '-'}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span className="inline-block px-2 py-1 bg-green-100 text-green-800 rounded font-semibold text-sm min-w-[2rem]">
                      {siswa.presensiStats.hadir}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-semibold text-sm min-w-[2rem]">
                      {siswa.presensiStats.sakit}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded font-semibold text-sm min-w-[2rem]">
                      {siswa.presensiStats.izin}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span className="inline-block px-2 py-1 bg-red-100 text-red-800 rounded font-semibold text-sm min-w-[2rem]">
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
