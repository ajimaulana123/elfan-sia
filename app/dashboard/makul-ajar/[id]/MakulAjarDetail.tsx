'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import NilaiManagement from './NilaiManagement'
import SiswaWithNilai from './SiswaWithNilai'
import PresensiManagement from './PresensiManagement'
import DeskripsiCapaianManagement from './DeskripsiCapaianManagement'

type MataKuliah = {
  id: string
  code: string | null
  nama: string
  sks: number | null
  blokKe: string | null
  status: boolean
}

type Profile = {
  namaLengkap: string | null
  gelarDepan: string | null
  gelarBelakang: string | null
  nip: string | null
  nim: string | null
}

type Guru = {
  email: string
  profileStaff?: Profile | null
  profile?: Profile | null
}

type Siswa = {
  id: string
  role: 'ADMIN' | 'KARYAWAN' | 'MAHASISWA' | 'GURU'
  email: string
  profileMahasiswa?: Profile | null
  profile?: Profile | null
}

type Pengajaran = {
  id: string
  semester: string | null
  tahunAjaran: string | null
  jumlahSiswa: number
  keterangan: string | null
  status: boolean
  createdAt: string
  updatedAt: string
  mataKuliah: MataKuliah
  guru: Guru
}

export default function MakulAjarDetail({ id }: { id: string }) {
  const router = useRouter()
  const [pengajaran, setPengajaran] = useState<Pengajaran | null>(null)
  const [siswaList, setSiswaList] = useState<Siswa[]>([])
  const [jumlahPertemuan, setJumlahPertemuan] = useState<number>(0)
  const [nilaiRataRata, setNilaiRataRata] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState<'siswa' | 'nilai' | 'presensi' | 'deskripsi'>('siswa')
  const [selectedSiswaId, setSelectedSiswaId] = useState<string | null>(null)

  useEffect(() => {
    fetchDetail()
    fetchSiswa()
  }, [id])

  const fetchDetail = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(`/api/makul-ajar/${id}`)
      const result = await response.json()

      if (response.ok && result.success) {
        setPengajaran(result.pengajaran)
        setJumlahPertemuan(result.jumlahPertemuan || 0)
        setNilaiRataRata(result.rataRataNilai)
      } else {
        setError(result.message || 'Gagal memuat data')
      }
    } catch (error) {
      console.error('Error fetching detail:', error)
      setError('Terjadi kesalahan saat memuat data')
    } finally {
      setLoading(false)
    }
  }

  const fetchSiswa = async () => {
    try {
      const response = await fetch('/api/users/mahasiswa')
      const result = await response.json()

      if (response.ok && result.success) {
        setSiswaList(result.users || [])
      } else {
        console.error('Error fetching siswa:', result.message)
      }
    } catch (error) {
      console.error('Error fetching siswa:', error)
    }
  }

  const getGuruName = () => {
    if (!pengajaran?.guru) return 'Guru'
    
    const profile = pengajaran.guru.profileStaff || pengajaran.guru.profile
    if (!profile?.namaLengkap) return pengajaran.guru.email || 'Guru'
    
    return profile.namaLengkap
  }

  const handleInputNilai = (siswaId?: string) => {
    if (siswaId) {
      setSelectedSiswaId(siswaId)
    }
    setActiveTab('nilai')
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

  if (error || !pengajaran) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error || 'Data tidak ditemukan'}</p>
            <Button onClick={() => router.back()}>
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div>
        <Button variant="ghost" onClick={() => router.back()} className="mb-2 text-sm">
          ← Back to Class List
        </Button>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">
          Detail Kelas {pengajaran.mataKuliah.code}-A
        </h1>
        <p className="text-sm sm:text-base text-gray-600">{pengajaran.mataKuliah.nama}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card>
          <CardContent className="pt-4 sm:pt-6 text-center">
            <div className="flex justify-center mb-2">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div className="text-2xl sm:text-3xl font-bold">{siswaList.length}</div>
            <div className="text-xs sm:text-sm text-gray-600">Students</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 sm:pt-6 text-center">
            <div className="flex justify-center mb-2">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-2xl sm:text-3xl font-bold">{jumlahPertemuan}</div>
            <div className="text-xs sm:text-sm text-gray-600">Meetings</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 sm:pt-6 text-center">
            <div className="flex justify-center mb-2">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="text-2xl sm:text-3xl font-bold">0</div>
            <div className="text-xs sm:text-sm text-gray-600">Assignments</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 sm:pt-6 text-center">
            <div className="flex justify-center mb-2">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="text-2xl sm:text-3xl font-bold">
              {nilaiRataRata !== null ? nilaiRataRata.toFixed(2) : '-'}
            </div>
            <div className="text-xs sm:text-sm text-gray-600">Avg Grade</div>
          </CardContent>
        </Card>
      </div>

      {/* Informasi Kelas */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Class Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Class Name</p>
              <p className="font-medium text-sm sm:text-base">{pengajaran.mataKuliah.code}-A</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Subject</p>
              <p className="font-medium text-sm sm:text-base">{pengajaran.mataKuliah.nama}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Room</p>
              <p className="font-medium text-sm sm:text-base">Ruang 101</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Schedule</p>
              <p className="font-medium text-sm sm:text-base">{pengajaran.keterangan || '-'}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Semester</p>
              <p className="font-medium text-sm sm:text-base">{pengajaran.semester || '-'}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Students</p>
              <p className="font-medium text-sm sm:text-base">{siswaList.length} students</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Card>
        <CardHeader>
          <div className="flex gap-2 sm:gap-4 border-b overflow-x-auto">
            <button
              onClick={() => setActiveTab('siswa')}
              className={`pb-2 px-3 sm:px-4 whitespace-nowrap text-sm ${
                activeTab === 'siswa'
                  ? 'border-b-2 border-blue-600 text-blue-600 font-medium'
                  : 'text-gray-600'
              }`}
            >
              Daftar Siswa
            </button>
            <button
              onClick={() => setActiveTab('nilai')}
              className={`pb-2 px-3 sm:px-4 whitespace-nowrap text-sm ${
                activeTab === 'nilai'
                  ? 'border-b-2 border-blue-600 text-blue-600 font-medium'
                  : 'text-gray-600'
              }`}
            >
              Nilai
            </button>
            <button
              onClick={() => setActiveTab('presensi')}
              className={`pb-2 px-3 sm:px-4 whitespace-nowrap text-sm ${
                activeTab === 'presensi'
                  ? 'border-b-2 border-blue-600 text-blue-600 font-medium'
                  : 'text-gray-600'
              }`}
            >
              Presensi
            </button>
            <button
              onClick={() => setActiveTab('deskripsi')}
              className={`pb-2 px-3 sm:px-4 whitespace-nowrap text-sm ${
                activeTab === 'deskripsi'
                  ? 'border-b-2 border-blue-600 text-blue-600 font-medium'
                  : 'text-gray-600'
              }`}
            >
              Deskripsi Capaian
            </button>
          </div>
        </CardHeader>
        <CardContent>
          {activeTab === 'siswa' && (
            <SiswaWithNilai
              mataKuliahId={pengajaran.mataKuliah.id}
              siswaList={siswaList}
              onInputNilai={handleInputNilai}
            />
          )}

          {activeTab === 'nilai' && pengajaran && (
            <NilaiManagement 
              mataKuliahId={pengajaran.mataKuliah.id}
              siswaList={siswaList}
              preSelectedSiswaId={selectedSiswaId}
              onClose={() => setSelectedSiswaId(null)}
              onNilaiChange={fetchDetail}
            />
          )}

          {activeTab === 'presensi' && pengajaran && (
            <PresensiManagement 
              mataKuliahId={pengajaran.mataKuliah.id}
              siswaList={siswaList}
              onPresensiChange={fetchDetail}
            />
          )}

          {activeTab === 'deskripsi' && pengajaran && (
            <DeskripsiCapaianManagement 
              mataKuliahId={pengajaran.mataKuliah.id}
              siswaList={siswaList}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
