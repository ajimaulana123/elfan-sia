'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type Siswa = {
  id: string
  namaLengkap: string
  nip: string
  email: string
}

type NilaiData = {
  mataKuliahNama: string
  jenisAsesmen: string
  nilai: number
  keterangan: string | null
}

type PresensiData = {
  mataKuliahNama: string
  hadir: number
  sakit: number
  izin: number
  alfa: number
  total: number
  persentase: number
}

type DeskripsiData = {
  mataKuliahNama: string
  deskripsi: string
  catatan: string | null
}

type AspekPenilaian = {
  kemandirian: string
  tanggungJawab: string
  komunikasi: string
  berpikirKritis: string
  keberanian: string
  kedisiplinan: string
  adaptasi: string
  pemecahanMasalah: string
  inisiatif: string
  kolaborasi: string
}

type AspekAdab = {
  adabKepadaAllah: string
  adabKepadaIlmu: string
  adabKepadaLingkungan: string
  deskripsiAdabAllah?: string
  deskripsiAdabIlmu?: string
  deskripsiAdabLingkungan?: string
}

type KeaktifanData = {
  bulan: string
  hadir: number
  sakit: number
  izin: number
  tanpaKeterangan: number
}

const ASPEK_OPTIONS = ['A', 'B', 'C', 'D', 'E']

const ListButtons = ({ textareaId }: { textareaId: string }) => {
  const insertBullet = () => {
    const textarea = document.getElementById(textareaId) as HTMLTextAreaElement
    if (!textarea) return
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const text = textarea.value
    const before = text.substring(0, start)
    const after = text.substring(end)
    const newText = before + (before && !before.endsWith('\n') ? '\n• ' : '• ') + after
    const event = new Event('input', { bubbles: true })
    textarea.value = newText
    textarea.dispatchEvent(event)
    setTimeout(() => {
      textarea.focus()
      const newPos = start + (before && !before.endsWith('\n') ? 3 : 2)
      textarea.setSelectionRange(newPos, newPos)
    }, 0)
  }

  const insertNumber = () => {
    const textarea = document.getElementById(textareaId) as HTMLTextAreaElement
    if (!textarea) return
    const start = textarea.selectionStart
    const text = textarea.value
    const before = text.substring(0, start)
    const after = text.substring(start)
    const lines = before.split('\n')
    const lastLine = lines[lines.length - 1]
    const match = lastLine.match(/^(\d+)\.\s/)
    const nextNum = match ? parseInt(match[1]) + 1 : 1
    const newText = before + (before && !before.endsWith('\n') ? '\n' : '') + nextNum + '. ' + after
    const event = new Event('input', { bubbles: true })
    textarea.value = newText
    textarea.dispatchEvent(event)
    setTimeout(() => {
      textarea.focus()
      const newPos = start + (before && !before.endsWith('\n') ? 1 : 0) + nextNum.toString().length + 2
      textarea.setSelectionRange(newPos, newPos)
    }, 0)
  }

  return (
    <div className="mb-2 flex gap-2">
      <button
        type="button"
        onClick={insertBullet}
        className="px-3 py-1 text-sm border rounded hover:bg-gray-50"
      >
        • Bullet List
      </button>
      <button
        type="button"
        onClick={insertNumber}
        className="px-3 py-1 text-sm border rounded hover:bg-gray-50"
      >
        1. Numbered List
      </button>
    </div>
  )
}

export default function CatatanPerwalianClient() {
  const [siswaList, setSiswaList] = useState<Siswa[]>([])
  const [selectedSiswa, setSelectedSiswa] = useState<Siswa | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Tahun Ajaran state
  const [tahunAjaranList, setTahunAjaranList] = useState<any[]>([])
  const [selectedTahunAjaran, setSelectedTahunAjaran] = useState('')
  const [selectedSemester, setSelectedSemester] = useState('')

  // Data mahasiswa
  const [nilaiList, setNilaiList] = useState<NilaiData[]>([])
  const [presensiList, setPresensiList] = useState<PresensiData[]>([])
  const [deskripsiList, setDeskripsiList] = useState<DeskripsiData[]>([])
  
  // Form penilaian
  const [aspekPenilaian, setAspekPenilaian] = useState<AspekPenilaian>({
    kemandirian: '',
    tanggungJawab: '',
    komunikasi: '',
    berpikirKritis: '',
    keberanian: '',
    kedisiplinan: '',
    adaptasi: '',
    pemecahanMasalah: '',
    inisiatif: '',
    kolaborasi: '',
  })
  
  const [aspekAdab, setAspekAdab] = useState<AspekAdab>({
    adabKepadaAllah: '',
    adabKepadaIlmu: '',
    adabKepadaLingkungan: '',
    deskripsiAdabAllah: '',
    deskripsiAdabIlmu: '',
    deskripsiAdabLingkungan: '',
  })
  
  const [keaktifan, setKeaktifan] = useState<KeaktifanData[]>([])
  
  const [catatanDosen, setCatatanDosen] = useState('')
  const [catatanMusyrif, setCatatanMusyrif] = useState('')
  const [activeTab, setActiveTab] = useState<'nilai-presensi' | 'deskripsi'>('nilai-presensi')

  useEffect(() => {
    fetchSiswaList()
    fetchTahunAjaranList()
  }, [])

  const fetchTahunAjaranList = async () => {
    try {
      const response = await fetch('/api/tahun-ajaran')
      const result = await response.json()
      
      if (result.success) {
        setTahunAjaranList(result.tahunAjaran)
        
        // Auto-select active period
        const activePeriod = result.tahunAjaran.find((ta: any) => ta.is_active)
        if (activePeriod) {
          setSelectedTahunAjaran(activePeriod.tahun)
          setSelectedSemester(activePeriod.semester)
        }
      }
    } catch (error) {
      console.error('Failed to fetch tahun ajaran:', error)
    }
  }

  const fetchSiswaList = async () => {
    try {
      setLoading(true)
      const siswaRes = await fetch('/api/perwalian/siswa')
      const siswaData = await siswaRes.json()
      
      if (siswaData.success) {
        setSiswaList(siswaData.data.map((s: any) => ({
          id: s.id,
          namaLengkap: s.namaLengkap,
          nip: s.nip,
          email: s.email,
        })))
      }
    } catch (error) {
      setError('Gagal memuat data mahasiswa')
    } finally {
      setLoading(false)
    }
  }

  const handleSelectSiswa = async (siswa: Siswa) => {
    setSelectedSiswa(siswa)
    setLoadingDetail(true)
    setError('')
    
    try {
      // Fetch all data in one request with tahun ajaran and semester filters
      const queryParams = new URLSearchParams()
      if (selectedTahunAjaran) queryParams.append('tahunAjaran', selectedTahunAjaran)
      if (selectedSemester) queryParams.append('semester', selectedSemester)
      
      const response = await fetch(`/api/perwalian/siswa/${siswa.id}/complete?${queryParams.toString()}`)
      const result = await response.json()
      
      if (!result.success) {
        setError(result.message || 'Gagal memuat data')
        return
      }

      const { nilai, presensi, deskripsi } = result.data

      // Set nilai
      setNilaiList(nilai)

      // Process and group presensi by mata kuliah
      const grouped = presensi.reduce((acc: any, curr: any) => {
        if (!acc[curr.mataKuliahNama]) {
          acc[curr.mataKuliahNama] = { hadir: 0, sakit: 0, izin: 0, alfa: 0, total: 0 }
        }
        const status = curr.status.toLowerCase()
        if (status === 'hadir') acc[curr.mataKuliahNama].hadir++
        else if (status === 'sakit') acc[curr.mataKuliahNama].sakit++
        else if (status === 'izin') acc[curr.mataKuliahNama].izin++
        else if (status === 'alfa') acc[curr.mataKuliahNama].alfa++
        acc[curr.mataKuliahNama].total++
        return acc
      }, {})
      
      const presensiArray = Object.entries(grouped).map(([nama, data]: [string, any]) => ({
        mataKuliahNama: nama,
        hadir: data.hadir,
        sakit: data.sakit,
        izin: data.izin,
        alfa: data.alfa,
        total: data.total,
        persentase: Math.round((data.hadir / data.total) * 100),
      }))
      
      setPresensiList(presensiArray)

      // Auto-calculate keaktifan from presensi data
      const keaktifanByMonth = presensi.reduce((acc: any, curr: any) => {
        const date = new Date(curr.tanggal)
        const monthNames = [
          'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
          'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ]
        const monthYear = `${monthNames[date.getMonth()]} ${date.getFullYear()}`
        
        if (!acc[monthYear]) {
          acc[monthYear] = { hadir: 0, sakit: 0, izin: 0, tanpaKeterangan: 0 }
        }
        
        const status = curr.status.toLowerCase()
        if (status === 'hadir') acc[monthYear].hadir++
        else if (status === 'sakit') acc[monthYear].sakit++
        else if (status === 'izin') acc[monthYear].izin++
        else if (status === 'alfa') acc[monthYear].tanpaKeterangan++
        
        return acc
      }, {})

      const keaktifanArray = Object.entries(keaktifanByMonth).map(([bulan, data]: [string, any]) => ({
        bulan,
        hadir: data.hadir,
        sakit: data.sakit,
        izin: data.izin,
        tanpaKeterangan: data.tanpaKeterangan,
      }))

      setKeaktifan(keaktifanArray)

      // Set deskripsi
      setDeskripsiList(deskripsi)

      // Load existing penilaian if any
      const penilaianRes = await fetch(`/api/penilaian-dosen-wali?siswaId=${siswa.id}&tahunAjaran=${selectedTahunAjaran}&semester=${selectedSemester}`)
      const penilaianData = await penilaianRes.json()
      
      if (penilaianData.success && penilaianData.data) {
        const p = penilaianData.data
        setAspekPenilaian(p.aspekPenilaian)
        setAspekAdab(p.aspekAdab)
        setCatatanDosen(p.catatanDosen || '')
        setCatatanMusyrif(p.catatanMusyrif || '')
      } else {
        // Reset form if no existing penilaian
        setAspekPenilaian({
          kemandirian: '',
          tanggungJawab: '',
          komunikasi: '',
          berpikirKritis: '',
          keberanian: '',
          kedisiplinan: '',
          adaptasi: '',
          pemecahanMasalah: '',
          inisiatif: '',
          kolaborasi: '',
        })
        setAspekAdab({
          adabKepadaAllah: '',
          adabKepadaIlmu: '',
          adabKepadaLingkungan: '',
          deskripsiAdabAllah: '',
          deskripsiAdabIlmu: '',
          deskripsiAdabLingkungan: '',
        })
        setCatatanDosen('')
        setCatatanMusyrif('')
      }
      
    } catch (error) {
      setError('Gagal memuat detail mahasiswa')
    } finally {
      setLoadingDetail(false)
    }
  }

  const handleSubmitPenilaian = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    if (!selectedSiswa) return

    if (!selectedTahunAjaran || !selectedSemester) {
      setError('Please select academic year and semester')
      setTimeout(() => setError(''), 3000)
      return
    }

    // Show loading state
    const submitButton = e.currentTarget.querySelector('button[type="submit"]') as HTMLButtonElement
    if (submitButton) {
      submitButton.disabled = true
      submitButton.textContent = 'Saving...'
    }

    try {
      const response = await fetch('/api/penilaian-dosen-wali/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          siswa_id: selectedSiswa.id,
          tahunAjaran: selectedTahunAjaran,
          semester: selectedSemester,
          aspekPenilaian,
          keaktifan,
          catatanDosen,
          aspekAdab,
          catatanMusyrif,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSuccess(`✅ ${result.message} - Data penilaian ${selectedSiswa.namaLengkap} telah tersimpan di database!`)
        setTimeout(() => setSuccess(''), 5000)
        
        // Scroll to top to show success message
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        setError(result.message)
        setTimeout(() => setError(''), 5000)
      }
    } catch (error) {
      setError('❌ Gagal menyimpan penilaian ke database')
      setTimeout(() => setError(''), 5000)
    } finally {
      // Reset button state
      if (submitButton) {
        submitButton.disabled = false
        submitButton.textContent = 'Save Penilaian'
      }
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

  return (
    <div className="space-y-6">
      {success && (
        <div className="bg-green-50 border-2 border-green-500 text-green-800 px-6 py-4 rounded-lg shadow-lg animate-pulse">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-bold text-lg">SUCCESS!</p>
              <p className="text-sm">{success}</p>
            </div>
          </div>
        </div>
      )}
      {error && (
        <div className="bg-red-50 border-2 border-red-500 text-red-800 px-6 py-4 rounded-lg shadow-lg">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-bold text-lg">ERROR!</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Select Student & Academic Period</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">Student</label>
              <select
                value={selectedSiswa?.id || ''}
                onChange={(e) => {
                  const siswa = siswaList.find(s => s.id === e.target.value)
                  if (siswa) handleSelectSiswa(siswa)
                }}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">-- Select Student --</option>
                {siswaList.map(siswa => (
                  <option key={siswa.id} value={siswa.id}>
                    {siswa.namaLengkap} ({siswa.nip})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Academic Year</label>
              <select
                value={selectedTahunAjaran}
                onChange={(e) => {
                  setSelectedTahunAjaran(e.target.value)
                  // Reset selected siswa to force reload
                  if (selectedSiswa) {
                    handleSelectSiswa(selectedSiswa)
                  }
                }}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">-- Select Year --</option>
                {Array.from(new Set(tahunAjaranList.map(ta => ta.tahun))).map(tahun => (
                  <option key={tahun} value={tahun}>{tahun}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Semester</label>
              <select
                value={selectedSemester}
                onChange={(e) => {
                  setSelectedSemester(e.target.value)
                  // Reset selected siswa to force reload
                  if (selectedSiswa) {
                    handleSelectSiswa(selectedSiswa)
                  }
                }}
                className="w-full border rounded px-3 py-2"
                disabled={!selectedTahunAjaran}
              >
                <option value="">-- Select Semester --</option>
                {tahunAjaranList
                  .filter(ta => ta.tahun === selectedTahunAjaran)
                  .map(ta => (
                    <option key={ta.id} value={ta.semester}>{ta.semester}</option>
                  ))}
              </select>
            </div>
          </div>

          {tahunAjaranList.find(ta => ta.tahun === selectedTahunAjaran && ta.semester === selectedSemester && ta.is_active) && (
            <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded text-sm text-green-700">
              ✓ Active Period
            </div>
          )}
        </CardContent>
      </Card>

      {selectedSiswa && (
        <>
          {loadingDetail ? (
            <div className="space-y-6">
              {/* Info Skeleton */}
              <Card>
                <CardHeader>
                  <div className="h-6 bg-gray-200 rounded w-48 animate-pulse"></div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i}>
                        <div className="h-4 bg-gray-200 rounded w-16 mb-2 animate-pulse"></div>
                        <div className="h-5 bg-gray-200 rounded w-32 animate-pulse"></div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Table Skeleton */}
              <Card>
                <CardHeader>
                  <div className="h-6 bg-gray-200 rounded w-64 animate-pulse"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-12 bg-gray-200 rounded animate-pulse"></div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Informasi Mahasiswa</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Nama</p>
                      <p className="font-medium">{selectedSiswa.namaLengkap}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">NIM</p>
                      <p className="font-medium">{selectedSiswa.nip}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{selectedSiswa.email}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Akademik Mahasiswa</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex border-b">
                      <button
                        onClick={() => setActiveTab('nilai-presensi')}
                        className={`px-4 py-2 font-medium ${
                          activeTab === 'nilai-presensi'
                            ? 'border-b-2 border-blue-600 text-blue-600'
                            : 'text-gray-600 hover:text-gray-800'
                        }`}
                      >
                        Nilai & Presensi
                      </button>
                      <button
                        onClick={() => setActiveTab('deskripsi')}
                        className={`px-4 py-2 font-medium ${
                          activeTab === 'deskripsi'
                            ? 'border-b-2 border-blue-600 text-blue-600'
                            : 'text-gray-600 hover:text-gray-800'
                        }`}
                      >
                        Deskripsi Capaian
                      </button>
                    </div>
                  </div>

                  {activeTab === 'nilai-presensi' && (
                    <>
                      {nilaiList.length === 0 && presensiList.length === 0 ? (
                        <p className="text-center text-gray-500 py-4">Belum ada data</p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b bg-gray-50">
                                <th className="text-left py-2 px-4" rowSpan={2}>Mata Kuliah</th>
                                <th className="text-center py-2 px-4 border-l" colSpan={4}>Nilai</th>
                                <th className="text-center py-2 px-4 border-l" colSpan={5}>Presensi</th>
                              </tr>
                              <tr className="border-b bg-gray-50">
                                <th className="text-center py-2 px-4 text-sm border-l">Formatif</th>
                                <th className="text-center py-2 px-4 text-sm">Kompetensi</th>
                                <th className="text-center py-2 px-4 text-sm">Portofolio</th>
                                <th className="text-center py-2 px-4 text-sm font-bold">Rata-rata</th>
                                <th className="text-center py-2 px-4 text-sm border-l">Hadir</th>
                                <th className="text-center py-2 px-4 text-sm">Sakit</th>
                                <th className="text-center py-2 px-4 text-sm">Izin</th>
                                <th className="text-center py-2 px-4 text-sm">Alfa</th>
                                <th className="text-center py-2 px-4 text-sm font-bold">%</th>
                              </tr>
                            </thead>
                            <tbody>
                              {(() => {
                                // Get all unique mata kuliah from both nilai and presensi
                                const mataKuliahSet = new Set([
                                  ...nilaiList.map(n => n.mataKuliahNama),
                                  ...presensiList.map(p => p.mataKuliahNama)
                                ])
                                const mataKuliahList = Array.from(mataKuliahSet)

                                // Group nilai by mata kuliah
                                const nilaiGrouped = nilaiList.reduce((acc: any, curr) => {
                                  if (!acc[curr.mataKuliahNama]) {
                                    acc[curr.mataKuliahNama] = {
                                      FORMATIF: null,
                                      KOMPETENSI: null,
                                      PORTOFOLIO: null,
                                    }
                                  }
                                  acc[curr.mataKuliahNama][curr.jenisAsesmen] = curr.nilai
                                  return acc
                                }, {})

                                // Group presensi by mata kuliah
                                const presensiGrouped = presensiList.reduce((acc: any, curr) => {
                                  acc[curr.mataKuliahNama] = curr
                                  return acc
                                }, {})

                                return mataKuliahList.map((mataKuliah) => {
                                  const nilai = nilaiGrouped[mataKuliah] || { FORMATIF: null, KOMPETENSI: null, PORTOFOLIO: null }
                                  const nilaiArray = [nilai.FORMATIF, nilai.KOMPETENSI, nilai.PORTOFOLIO].filter(n => n !== null)
                                  const rataRata = nilaiArray.length > 0 
                                    ? Math.round(nilaiArray.reduce((sum, n) => sum + n, 0) / nilaiArray.length)
                                    : 0

                                  const presensi = presensiGrouped[mataKuliah] || { 
                                    hadir: 0, sakit: 0, izin: 0, alfa: 0, total: 0, persentase: 0 
                                  }

                                  return (
                                    <tr key={mataKuliah} className="border-b hover:bg-gray-50">
                                      <td className="py-2 px-4 font-medium">{mataKuliah}</td>
                                      <td className="py-2 px-4 text-center border-l">{nilai.FORMATIF || '-'}</td>
                                      <td className="py-2 px-4 text-center">{nilai.KOMPETENSI || '-'}</td>
                                      <td className="py-2 px-4 text-center">{nilai.PORTOFOLIO || '-'}</td>
                                      <td className="py-2 px-4 text-center font-bold text-blue-600">{rataRata || '-'}</td>
                                      <td className="py-2 px-4 text-center text-green-600 font-semibold border-l">{presensi.hadir}</td>
                                      <td className="py-2 px-4 text-center text-yellow-600">{presensi.sakit}</td>
                                      <td className="py-2 px-4 text-center text-blue-600">{presensi.izin}</td>
                                      <td className="py-2 px-4 text-center text-red-600">{presensi.alfa}</td>
                                      <td className="py-2 px-4 text-center">
                                        {presensi.total > 0 ? (
                                          <span className={`px-2 py-1 rounded text-sm font-semibold ${
                                            presensi.persentase >= 80 ? 'bg-green-100 text-green-700' :
                                            presensi.persentase >= 60 ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                          }`}>
                                            {presensi.persentase}%
                                          </span>
                                        ) : '-'}
                                      </td>
                                    </tr>
                                  )
                                })
                              })()}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </>
                  )}

                  {activeTab === 'deskripsi' && (
                    <>
                      {deskripsiList.length === 0 ? (
                        <p className="text-center text-gray-500 py-4">Belum ada deskripsi capaian dari dosen pengajar</p>
                      ) : (
                        <div className="space-y-4">
                          {deskripsiList.map((desk, idx) => (
                            <div key={idx} className="border rounded-lg p-4 bg-gray-50">
                              <h4 className="font-semibold mb-3 text-blue-600">{desk.mataKuliahNama}</h4>
                              
                              <div className="space-y-2">
                                <div>
                                  <p className="text-sm font-medium text-gray-600 mb-1">Deskripsi Capaian:</p>
                                  <p className="text-gray-800">{desk.deskripsi}</p>
                                </div>
                                
                                {desk.catatan && (
                                  <div>
                                    <p className="text-sm font-medium text-gray-600 mb-1">Catatan:</p>
                                    <p className="text-gray-700 italic">{desk.catatan}</p>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Penilaian Dosen Wali</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmitPenilaian} className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-4">Aspek Kepribadian</h3>
                      
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse border">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="border p-2 text-left">No.</th>
                              <th className="border p-2 text-left">Aspek Penilaian</th>
                              <th className="border p-2 text-center">Nilai</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { key: 'kemandirian', label: 'Kemandirian' },
                              { key: 'tanggungJawab', label: 'Tanggung Jawab' },
                              { key: 'komunikasi', label: 'Komunikasi' },
                              { key: 'berpikirKritis', label: 'Berpikir Kritis' },
                              { key: 'keberanian', label: 'Keberanian' },
                              { key: 'kedisiplinan', label: 'Kedisiplinan' },
                              { key: 'adaptasi', label: 'Adaptasi' },
                              { key: 'pemecahanMasalah', label: 'Pemecahan Masalah' },
                              { key: 'inisiatif', label: 'Inisiatif' },
                              { key: 'kolaborasi', label: 'Kolaborasi' },
                            ].map((aspek, idx) => (
                              <tr key={aspek.key}>
                                <td className="border p-2 text-center">{idx + 1}</td>
                                <td className="border p-2">{aspek.label}</td>
                                <td className="border p-2">
                                  <select
                                    value={aspekPenilaian[aspek.key as keyof AspekPenilaian]}
                                    onChange={(e) => setAspekPenilaian({
                                      ...aspekPenilaian,
                                      [aspek.key]: e.target.value
                                    })}
                                    className="w-full border rounded px-2 py-1"
                                  >
                                    <option value="">-- Pilih --</option>
                                    {ASPEK_OPTIONS.map(opt => (
                                      <option key={opt} value={opt}>{opt}</option>
                                    ))}
                                  </select>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-4">Keaktifan</h3>
                      {keaktifan.length === 0 ? (
                        <p className="text-center text-gray-500 py-4">Belum ada data presensi</p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse border">
                            <thead>
                              <tr className="bg-gray-50">
                                <th className="border p-2">No.</th>
                                <th className="border p-2">Keaktifan</th>
                                <th className="border p-2">Ktr</th>
                              </tr>
                            </thead>
                            <tbody>
                              {keaktifan.map((k, idx) => (
                                <React.Fragment key={idx}>
                                  <tr>
                                    <td className="border p-2 text-center" rowSpan={5}>{idx + 1}</td>
                                    <td className="border p-2 font-semibold">{k.bulan}</td>
                                    <td className="border p-2"></td>
                                  </tr>
                                  <tr>
                                    <td className="border p-2 pl-8">- Hadir</td>
                                    <td className="border p-2 text-center font-medium text-green-600">{k.hadir}</td>
                                  </tr>
                                  <tr>
                                    <td className="border p-2 pl-8">- Sakit</td>
                                    <td className="border p-2 text-center font-medium text-yellow-600">{k.sakit}</td>
                                  </tr>
                                  <tr>
                                    <td className="border p-2 pl-8">- Izin</td>
                                    <td className="border p-2 text-center font-medium text-blue-600">{k.izin}</td>
                                  </tr>
                                  <tr>
                                    <td className="border p-2 pl-8">- Tanpa Keterangan</td>
                                    <td className="border p-2 text-center font-medium text-red-600">{k.tanpaKeterangan}</td>
                                  </tr>
                                </React.Fragment>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Catatan Dosen:</h3>
                      <ListButtons textareaId="catatanDosen" />
                      <textarea
                        id="catatanDosen"
                        value={catatanDosen}
                        onChange={(e) => setCatatanDosen(e.target.value)}
                        className="w-full border rounded px-3 py-2 font-mono"
                        rows={5}
                        placeholder="Tulis catatan penilaian di sini...&#10;&#10;Contoh:&#10;• Item pertama&#10;• Item kedua&#10;&#10;atau&#10;&#10;1. Item pertama&#10;2. Item kedua"
                      />
                    </div>

                    <div>
                      <h3 className="font-semibold mb-4">Aspek Adab</h3>
                      
                      <div className="space-y-4">
                        <div className="border rounded-lg p-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                            <div className="md:col-span-2">
                              <label className="font-semibold block mb-2">1. Adab Kepada Allah & Rasul-Nya</label>
                              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1 mb-3">
                                <li>Rajin melaksanakan ibadah wajib</li>
                                <li>Gemar Tilawah</li>
                                <li>Gemar melaksanakan ibadah sunnah</li>
                              </ul>
                            </div>
                            <div>
                              <label className="text-sm font-medium block mb-2">Nilai</label>
                              <select
                                value={aspekAdab.adabKepadaAllah}
                                onChange={(e) => setAspekAdab({
                                  ...aspekAdab,
                                  adabKepadaAllah: e.target.value
                                })}
                                className="w-full border rounded px-2 py-1"
                              >
                                <option value="">-- Pilih --</option>
                                {ASPEK_OPTIONS.map(opt => (
                                  <option key={opt} value={opt}>{opt}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium block mb-2">Deskripsi</label>
                            <ListButtons textareaId="deskripsiAdabAllah" />
                            <textarea
                              id="deskripsiAdabAllah"
                              value={aspekAdab.deskripsiAdabAllah || ''}
                              onChange={(e) => setAspekAdab({
                                ...aspekAdab,
                                deskripsiAdabAllah: e.target.value
                              })}
                              className="w-full border rounded px-3 py-2 font-mono"
                              rows={3}
                              placeholder="Contoh:&#10;• Tergerak secara mandiri untuk memenuhi hak-hak Allah&#10;• Aktif berjamaah di masjid"
                            />
                          </div>
                        </div>

                        <div className="border rounded-lg p-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                            <div className="md:col-span-2">
                              <label className="font-semibold block mb-2">2. Adab Kepada Ilmu & Guru</label>
                              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1 mb-3">
                                <li>Keaktifan belajar di kelas</li>
                                <li>Kepatuhan kepada guru</li>
                              </ul>
                            </div>
                            <div>
                              <label className="text-sm font-medium block mb-2">Nilai</label>
                              <select
                                value={aspekAdab.adabKepadaIlmu}
                                onChange={(e) => setAspekAdab({
                                  ...aspekAdab,
                                  adabKepadaIlmu: e.target.value
                                })}
                                className="w-full border rounded px-2 py-1"
                              >
                                <option value="">-- Pilih --</option>
                                {ASPEK_OPTIONS.map(opt => (
                                  <option key={opt} value={opt}>{opt}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium block mb-2">Deskripsi</label>
                            <ListButtons textareaId="deskripsiAdabIlmu" />
                            <textarea
                              id="deskripsiAdabIlmu"
                              value={aspekAdab.deskripsiAdabIlmu || ''}
                              onChange={(e) => setAspekAdab({
                                ...aspekAdab,
                                deskripsiAdabIlmu: e.target.value
                              })}
                              className="w-full border rounded px-3 py-2 font-mono"
                              rows={3}
                              placeholder="Contoh:&#10;• Sangat aktif dan antusias mengikuti pembelajaran&#10;• Sangat menghormati dan patuh kepada guru"
                            />
                          </div>
                        </div>

                        <div className="border rounded-lg p-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                            <div className="md:col-span-2">
                              <label className="font-semibold block mb-2">3. Adab Kepada Lingkungan</label>
                              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1 mb-3">
                                <li>Kepedulian terhadap sesama</li>
                                <li>Kepekaan menjaga kebersihan lingkungan</li>
                                <li>Berlaku amanah terhadap perlengkapan pribadi</li>
                              </ul>
                            </div>
                            <div>
                              <label className="text-sm font-medium block mb-2">Nilai</label>
                              <select
                                value={aspekAdab.adabKepadaLingkungan}
                                onChange={(e) => setAspekAdab({
                                  ...aspekAdab,
                                  adabKepadaLingkungan: e.target.value
                                })}
                                className="w-full border rounded px-2 py-1"
                              >
                                <option value="">-- Pilih --</option>
                                {ASPEK_OPTIONS.map(opt => (
                                  <option key={opt} value={opt}>{opt}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium block mb-2">Deskripsi</label>
                            <ListButtons textareaId="deskripsiAdabLingkungan" />
                            <textarea
                              id="deskripsiAdabLingkungan"
                              value={aspekAdab.deskripsiAdabLingkungan || ''}
                              onChange={(e) => setAspekAdab({
                                ...aspekAdab,
                                deskripsiAdabLingkungan: e.target.value
                              })}
                              className="w-full border rounded px-3 py-2 font-mono"
                              rows={3}
                              placeholder="Contoh:&#10;• Peduli dengan kondisi lingkungan&#10;• Peka dengan kondisi lingkungan"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Catatan dari Musyrif:</h3>
                      <ListButtons textareaId="catatanMusyrif" />
                      <textarea
                        id="catatanMusyrif"
                        value={catatanMusyrif}
                        onChange={(e) => setCatatanMusyrif(e.target.value)}
                        className="w-full border rounded px-3 py-2 font-mono"
                        rows={5}
                        placeholder="Tulis catatan dari musyrif di sini..."
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6">
                        Save Penilaian
                      </Button>
                      <Button
                        type="button"
                        onClick={() => setSelectedSiswa(null)}
                        variant="outline"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  )
}
