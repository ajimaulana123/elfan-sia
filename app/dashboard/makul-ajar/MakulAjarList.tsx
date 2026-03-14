'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

type MataKuliah = {
  id: string
  code: string | null
  nama: string
  sks: number | null
  blokKe: string | null
}

type Pengajaran = {
  id: string
  semester: string | null
  tahunAjaran: string | null
  jumlahSiswa: number
  jumlahPertemuan?: number
  rataRataNilai?: number | null
  keterangan: string | null
  mataKuliah: MataKuliah
  guru?: {
    id?: string
    email?: string
    profileStaff?: {
      namaLengkap: string | null
    } | null
    profile?: {
      namaLengkap: string | null
    } | null
  } | null
  createdAt: string
}

export default function MakulAjarList() {
  const router = useRouter()
  const [pengajaran, setPengajaran] = useState<Pengajaran[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
    fetchPengajaran()
  }, [])

  const fetchPengajaran = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/makul-ajar')
      const result = await response.json()

      if (response.ok && result.success) {
        setPengajaran(result.pengajaran || [])
      } else {
        setError(result.message || 'Gagal memuat data')
      }
    } catch (error) {
      console.error('Error fetching pengajaran:', error)
      setError('Terjadi kesalahan saat memuat data')
    } finally {
      setLoading(false)
    }
  }

  const handleDetail = (id: string) => {
    router.push(`/dashboard/makul-ajar/${id}`)
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="text-center text-gray-500">
            Memuat data...
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="text-center text-red-600">
            {error}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {pengajaran.length === 0 ? (
        <Card>
          <CardContent className="py-8">
            <div className="text-center">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-gray-600 text-lg font-medium">Belum ada jadwal mata kuliah</p>
              <p className="text-gray-500 text-sm mt-2">Anda belum memiliki jam mengajar untuk periode ini</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pengajaran.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">
                  {item.mataKuliah.code && `[${item.mataKuliah.code}] `}
                  {item.mataKuliah.nama}
                </CardTitle>
                {item.guru && (item.guru.profileStaff?.namaLengkap || item.guru.profile?.namaLengkap) && (
                  <p className="text-sm text-gray-600 mt-1">
                    Pengampu: {item.guru.profileStaff?.namaLengkap || item.guru.profile?.namaLengkap}
                  </p>
                )}
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  {item.mataKuliah.sks && (
                    <Badge variant="outline">
                      {item.mataKuliah.sks} SKS
                    </Badge>
                  )}
                  {item.mataKuliah.blokKe && (
                    <Badge variant="outline">
                      Blok {item.mataKuliah.blokKe}
                    </Badge>
                  )}
                </div>

                <div className="space-y-2 text-sm">
                  {item.semester && (
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span className="text-gray-700">{item.semester}</span>
                    </div>
                  )}

                  {item.tahunAjaran && (
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-gray-700">TA {item.tahunAjaran}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                    <span className="text-gray-700">
                      {item.jumlahSiswa} Siswa
                    </span>
                  </div>

                  {item.jumlahPertemuan !== undefined && (
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        />
                      </svg>
                      <span className="text-gray-700">
                        {item.jumlahPertemuan} Pertemuan
                      </span>
                    </div>
                  )}

                  {item.rataRataNilai !== undefined && item.rataRataNilai !== null && (
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Rata-rata: {item.rataRataNilai.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>

                {item.keterangan && (
                  <p className="text-xs text-gray-500 italic">
                    {item.keterangan}
                  </p>
                )}

                <Button
                  onClick={() => handleDetail(item.id)}
                  className="w-full mt-2"
                  size="sm"
                >
                  Lihat Detail
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
