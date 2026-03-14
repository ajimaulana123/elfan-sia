'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type Siswa = {
  id: string
  namaLengkap: string
  nip: string
  email: string
}

type MataKuliahData = {
  mataKuliahNama: string
  dosenPengampu: string
  nilaiFormatif: number | null
  nilaiKompetensi: number | null
  nilaiPortofolio: number | null
  nilaiRataRata: number
  presensiHadir: number
  presensiSakit: number
  presensiIzin: number
  presensiAlfa: number
  presensiTotal: number
  presensiPersentase: number
  catatanDosen: string
}

type PenilaianAspek = {
  kemandirian: string
  tanggungJawab: string
  komunikasi: string
  berpikir_kritis: string
  keberanian: string
  kedisiplinan: string
  adaptasi: string
  pemecahan_masalah: string
  inisiatif: string
  kolaborasi: string
}

type Keaktifan = {
  bulan1: {
    nama: string
    hadir: number
    sakit: number
    izin: number
    tanpaKeterangan: number
  }
  bulan2: {
    nama: string
    hadir: number
    sakit: number
    izin: number
    tanpaKeterangan: number
  }
}

type PenilaianAdab = {
  adab_kepada_allah: string
  deskripsi_adab_allah: string
  adab_kepada_ilmu: string
  deskripsi_adab_ilmu: string
  adab_kepada_lingkungan: string
  deskripsi_adab_lingkungan: string
}

type PenilaianDosenWali = {
  siswaId: string
  dwiWulanId: string
  aspek_kepribadian: PenilaianAspek
  aspek_adab: PenilaianAdab
  keaktifan: Keaktifan
  catatan_dosen: string
  catatan_musyrif: string
}

export default function CatatanPerwalianRefactored() {
  const [siswaList, setSiswaList] = useState<Siswa[]>([])
  const [tahunAjaranList, setTahunAjaranList] = useState<any[]>([])
  
  const [selectedSiswaId, setSelectedSiswaId] = useState('')
  const [selectedTahunAjaran, setSelectedTahunAjaran] = useState('')
  const [selectedSemester, setSelectedSemester] = useState('')
  
  const [selectedSiswa, setSelectedSiswa] = useState<Siswa | null>(null)
  const [mataKuliahList, setMataKuliahList] = useState<MataKuliahData[]>([])
  const [activeTab, setActiveTab] = useState<'nilai' | 'capaian'>('nilai')
  const [penilaianDosenWali, setPenilaianDosenWali] = useState<PenilaianDosenWali>({
    siswaId: '',
    dwiWulanId: '',
    aspek_kepribadian: {
      kemandirian: '',
      tanggungJawab: '',
      komunikasi: '',
      berpikir_kritis: '',
      keberanian: '',
      kedisiplinan: '',
      adaptasi: '',
      pemecahan_masalah: '',
      inisiatif: '',
      kolaborasi: '',
    },
    aspek_adab: {
      adab_kepada_allah: '',
      deskripsi_adab_allah: '',
      adab_kepada_ilmu: '',
      deskripsi_adab_ilmu: '',
      adab_kepada_lingkungan: '',
      deskripsi_adab_lingkungan: '',
    },
    keaktifan: {
      bulan1: {
        nama: '',
        hadir: 0,
        sakit: 0,
        izin: 0,
        tanpaKeterangan: 0,
      },
      bulan2: {
        nama: '',
        hadir: 0,
        sakit: 0,
        izin: 0,
        tanpaKeterangan: 0,
      },
    },
    catatan_dosen: '',
    catatan_musyrif: '',
  })
  const [savingPenilaian, setSavingPenilaian] = useState(false)
  
  const [loading, setLoading] = useState(true)
  const [loadingData, setLoadingData] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchInitialData()
  }, [])

  useEffect(() => {
    if (selectedSiswaId && selectedTahunAjaran && selectedSemester) {
      loadFilteredData()
    }
  }, [selectedSiswaId, selectedTahunAjaran, selectedSemester])

  const fetchInitialData = async () => {
    try {
      setLoading(true)
      const [siswaRes, tahunRes] = await Promise.all([
        fetch('/api/perwalian/siswa'),
        fetch('/api/tahun-ajaran'),
      ])

      const siswaData = await siswaRes.json()
      const tahunData = await tahunRes.json()

      if (siswaData.success) {
        setSiswaList(siswaData.data.map((s: any) => ({
          id: s.id,
          namaLengkap: s.namaLengkap,
          nip: s.nip,
          email: s.email,
        })))
      }

      if (tahunData.success) {
        setTahunAjaranList(tahunData.tahunAjaran)
        
        const activePeriod = tahunData.tahunAjaran.find((ta: any) => ta.is_active)
        if (activePeriod) {
          setSelectedTahunAjaran(activePeriod.tahun)
          setSelectedSemester(activePeriod.semester)
        }
      }
    } catch (err) {
      setError('Gagal memuat data awal')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const loadFilteredData = async () => {
    try {
      setLoadingData(true)
      setError('')

      const siswa = siswaList.find(s => s.id === selectedSiswaId)
      if (siswa) {
        setSelectedSiswa(siswa)
      }

      const queryParams = new URLSearchParams({
        tahunAjaran: selectedTahunAjaran,
        semester: selectedSemester,
      })

      const response = await fetch(`/api/perwalian/siswa/${selectedSiswaId}/mata-kuliah-semester?${queryParams.toString()}`)
      const result = await response.json()

      if (result.success) {
        setMataKuliahList(result.data)
      } else {
        setError(result.message || 'Gagal memuat data mata kuliah')
        setMataKuliahList([])
      }

      const dwiWulanRes = await fetch(`/api/dwi-wulan?nama=${encodeURIComponent(selectedSemester)}`)
      const dwiWulanData = await dwiWulanRes.json()
      const dwiWulanId = dwiWulanData.data?.id || ''
      
      const startDate = new Date(dwiWulanData.data?.tanggalMulai)
      const endDate = new Date(dwiWulanData.data?.tanggalSelesai)
      
      const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
      const bulan1Nama = monthNames[startDate.getMonth()]
      const bulan2Nama = monthNames[endDate.getMonth()]

      setPenilaianDosenWali(prev => ({
        ...prev,
        siswaId: selectedSiswaId,
        dwiWulanId,
        keaktifan: {
          bulan1: {
            nama: bulan1Nama,
            hadir: 0,
            sakit: 0,
            izin: 0,
            tanpaKeterangan: 0,
          },
          bulan2: {
            nama: bulan2Nama,
            hadir: 0,
            sakit: 0,
            izin: 0,
            tanpaKeterangan: 0,
          },
        },
      }))
    } catch (err) {
      setError('Gagal memuat data')
      console.error(err)
      setMataKuliahList([])
    } finally {
      setLoadingData(false)
    }
  }

  const savePenilaianDosenWali = async () => {
    try {
      setSavingPenilaian(true)
      const response = await fetch('/api/penilaian-dosen-wali/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(penilaianDosenWali),
      })

      const result = await response.json()
      if (result.success) {
        alert('Penilaian dosen wali berhasil disimpan')
      } else {
        alert('Gagal menyimpan penilaian: ' + result.message)
      }
    } catch (err) {
      console.error(err)
      alert('Terjadi kesalahan saat menyimpan penilaian')
    } finally {
      setSavingPenilaian(false)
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
      {error && (
        <div className="bg-red-50 border-2 border-red-500 text-red-800 px-6 py-4 rounded-lg">
          <p className="font-bold">Error: {error}</p>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Filter Data Mahasiswa</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">Mahasiswa</label>
              <select
                value={selectedSiswaId}
                onChange={(e) => setSelectedSiswaId(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">-- Pilih Mahasiswa --</option>
                {siswaList.map(siswa => (
                  <option key={siswa.id} value={siswa.id}>
                    {siswa.namaLengkap} ({siswa.nip})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Tahun Ajaran</label>
              <select
                value={selectedTahunAjaran}
                onChange={(e) => setSelectedTahunAjaran(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">-- Pilih Tahun --</option>
                {Array.from(new Set(tahunAjaranList.map(ta => ta.tahun))).map(tahun => (
                  <option key={tahun} value={tahun}>{tahun}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Semester / Dwi Wulan</label>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="w-full border rounded px-3 py-2"
                disabled={!selectedTahunAjaran}
              >
                <option value="">-- Pilih Semester --</option>
                {tahunAjaranList
                  .filter(ta => ta.tahun === selectedTahunAjaran)
                  .map(ta => (
                    <option key={ta.id} value={ta.semester}>{ta.semester}</option>
                  ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedSiswa && (
        <Card>
          <CardHeader>
            <CardTitle>Informasi Mahasiswa</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Nama</p>
                <p className="font-medium text-lg">{selectedSiswa.namaLengkap}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">NIM</p>
                <p className="font-medium text-lg">{selectedSiswa.nip}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium text-sm">{selectedSiswa.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {selectedSiswa && (
        <Card>
          <CardHeader>
            <CardTitle>Data Akademik Mahasiswa</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex border-b border-gray-300 mb-6">
              <button
                onClick={() => setActiveTab('nilai')}
                className={`px-6 py-3 font-medium text-sm transition-colors ${
                  activeTab === 'nilai'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Nilai & Presensi
              </button>
              <button
                onClick={() => setActiveTab('capaian')}
                className={`px-6 py-3 font-medium text-sm transition-colors ${
                  activeTab === 'capaian'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Capaian & Catatan
              </button>
            </div>

            {loadingData ? (
              <div className="text-center text-gray-500 py-8">Memuat data...</div>
            ) : mataKuliahList.length === 0 ? (
              <div className="text-center text-gray-500 py-8">Tidak ada data mata kuliah untuk periode ini</div>
            ) : (
              <>
                {activeTab === 'nilai' && (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-300">
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Mata Kuliah</th>
                          <th colSpan={4} className="text-center py-3 px-4 font-semibold text-gray-700 border-l border-gray-300">Nilai</th>
                          <th colSpan={5} className="text-center py-3 px-4 font-semibold text-gray-700 border-l border-gray-300">Presensi</th>
                        </tr>
                        <tr className="border-b border-gray-300 bg-gray-50">
                          <th className="text-left py-2 px-4 text-sm font-medium text-gray-600"></th>
                          <th className="text-center py-2 px-3 text-sm font-medium text-gray-600">Formatif</th>
                          <th className="text-center py-2 px-3 text-sm font-medium text-gray-600">Kompetensi</th>
                          <th className="text-center py-2 px-3 text-sm font-medium text-gray-600">Portofolio</th>
                          <th className="text-center py-2 px-3 text-sm font-medium text-gray-600 border-l border-gray-300">Rata-rata</th>
                          <th className="text-center py-2 px-3 text-sm font-medium text-gray-600 border-l border-gray-300">Hadir</th>
                          <th className="text-center py-2 px-3 text-sm font-medium text-gray-600">Sakit</th>
                          <th className="text-center py-2 px-3 text-sm font-medium text-gray-600">Izin</th>
                          <th className="text-center py-2 px-3 text-sm font-medium text-gray-600">Alfa</th>
                          <th className="text-center py-2 px-3 text-sm font-medium text-gray-600">%</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mataKuliahList.map((mk, idx) => (
                          <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="py-3 px-4 font-medium text-gray-800">{mk.mataKuliahNama}</td>
                            <td className="text-center py-3 px-3 text-gray-700">{mk.nilaiFormatif || '-'}</td>
                            <td className="text-center py-3 px-3 text-gray-700">{mk.nilaiKompetensi || '-'}</td>
                            <td className="text-center py-3 px-3 text-gray-700">{mk.nilaiPortofolio || '-'}</td>
                            <td className="text-center py-3 px-3 font-bold text-blue-600 border-l border-gray-300">{mk.nilaiRataRata || '-'}</td>
                            <td className="text-center py-3 px-3 text-green-600 font-medium border-l border-gray-300">{mk.presensiHadir}</td>
                            <td className="text-center py-3 px-3 text-yellow-600 font-medium">{mk.presensiSakit}</td>
                            <td className="text-center py-3 px-3 text-blue-600 font-medium">{mk.presensiIzin}</td>
                            <td className="text-center py-3 px-3 text-red-600 font-medium">{mk.presensiAlfa}</td>
                            <td className={`text-center py-3 px-3 font-bold ${
                              mk.presensiPersentase >= 80 ? 'text-green-600' :
                              mk.presensiPersentase >= 60 ? 'text-yellow-600' :
                              'text-red-600'
                            }`}>
                              {mk.presensiPersentase > 0 ? `${mk.presensiPersentase}%` : '-'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'capaian' && (
                  <div className="space-y-4">
                    {mataKuliahList.map((mk, idx) => (
                      <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-semibold text-gray-800">{mk.mataKuliahNama}</h4>
                            <p className="text-sm text-gray-600">Dosen: {mk.dosenPengampu}</p>
                          </div>
                        </div>
                        {mk.catatanDosen ? (
                          <p className="text-gray-700 text-sm leading-relaxed">{mk.catatanDosen}</p>
                        ) : (
                          <p className="text-gray-500 text-sm italic">Tidak ada catatan dosen</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Card 1: Aspek Kepribadian + Keaktifan + Catatan Dosen Wali */}
      {selectedSiswa && (
        <Card>
          <CardHeader>
            <CardTitle>Penilaian Dosen Wali - Aspek Kepribadian & Keaktifan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Aspek Kepribadian & Keaktifan Side by Side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                {/* Aspek Kepribadian Table */}
                <div>
                  <div className="overflow-x-auto border border-gray-400">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-300 border border-gray-400">
                          <th className="py-2 px-3 font-bold text-gray-800 text-sm border border-gray-400 w-12">No.</th>
                          <th className="py-2 px-3 font-bold text-gray-800 text-sm border border-gray-400">Aspek Penilaian</th>
                          <th className="py-2 px-3 font-bold text-gray-800 text-sm border border-gray-400 w-16">Nilai</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { key: 'kemandirian', label: 'Kemandirian' },
                          { key: 'tanggungJawab', label: 'Tanggung Jawab' },
                          { key: 'komunikasi', label: 'Komunikasi' },
                          { key: 'berpikir_kritis', label: 'Berpikir Kritis' },
                          { key: 'keberanian', label: 'Keberanian' },
                          { key: 'kedisiplinan', label: 'Kedisiplinan' },
                          { key: 'adaptasi', label: 'Adaptasi' },
                          { key: 'pemecahan_masalah', label: 'Pemecahan Masalah' },
                          { key: 'inisiatif', label: 'Inisiatif' },
                          { key: 'kolaborasi', label: 'Kolaborasi' },
                        ].map((item, idx) => (
                          <tr key={item.key} className="border border-gray-400">
                            <td className="py-2 px-3 font-medium text-gray-800 text-sm border border-gray-400 text-center bg-gray-100">{idx + 1}</td>
                            <td className="py-2 px-3 font-medium text-gray-800 text-sm border border-gray-400">{item.label}</td>
                            <td className="py-2 px-3 text-center border border-gray-400">
                              <select
                                value={penilaianDosenWali.aspek_kepribadian[item.key as keyof PenilaianAspek]}
                                onChange={(e) => setPenilaianDosenWali(prev => ({
                                  ...prev,
                                  aspek_kepribadian: {
                                    ...prev.aspek_kepribadian,
                                    [item.key]: e.target.value,
                                  },
                                }))}
                                className="w-14 border border-gray-400 rounded px-2 py-1 text-sm"
                              >
                                <option value="">-</option>
                                <option value="A">A</option>
                                <option value="B">B</option>
                                <option value="C">C</option>
                                <option value="D">D</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Keaktifan Table */}
                <div>
                  <div className="overflow-x-auto border border-gray-400">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-300 border border-gray-400">
                          <th className="py-2 px-3 font-bold text-gray-800 text-sm border border-gray-400 w-12">No.</th>
                          <th className="py-2 px-3 font-bold text-gray-800 text-sm border border-gray-400">Keaktifan</th>
                          <th className="py-2 px-3 font-bold text-gray-800 text-sm border border-gray-400 w-16">Ktr</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { no: 1, bulan: penilaianDosenWali.keaktifan.bulan1, key: 'bulan1' },
                          { no: 2, bulan: penilaianDosenWali.keaktifan.bulan2, key: 'bulan2' },
                        ].map((item) => (
                          <React.Fragment key={item.key}>
                            {/* Bulan Header Row */}
                            <tr className="border border-gray-400 bg-gray-50">
                              <td className="py-2 px-3 font-bold text-gray-800 text-sm border border-gray-400 text-center bg-gray-100">{item.no}</td>
                              <td colSpan={2} className="py-2 px-3 font-medium text-gray-800 text-sm border border-gray-400">{item.bulan.nama}</td>
                            </tr>
                            {/* Hadir Row */}
                            <tr className="border border-gray-400">
                              <td className="py-2 px-3 text-gray-800 text-sm border border-gray-400 text-center">-</td>
                              <td className="py-2 px-3 font-medium text-gray-800 text-sm border border-gray-400">Hadir</td>
                              <td className="py-2 px-3 text-center border border-gray-400">
                                <input
                                  type="number"
                                  min="0"
                                  value={item.bulan.hadir}
                                  onChange={(e) => setPenilaianDosenWali(prev => ({
                                    ...prev,
                                    keaktifan: {
                                      ...prev.keaktifan,
                                      [item.key]: {
                                        ...prev.keaktifan[item.key as keyof Keaktifan],
                                        hadir: parseInt(e.target.value) || 0,
                                      },
                                    },
                                  }))}
                                  className="w-14 border border-gray-400 rounded px-2 py-1 text-sm text-center"
                                  placeholder="0"
                                />
                              </td>
                            </tr>
                            {/* Sakit Row */}
                            <tr className="border border-gray-400">
                              <td className="py-2 px-3 text-gray-800 text-sm border border-gray-400 text-center">-</td>
                              <td className="py-2 px-3 font-medium text-gray-800 text-sm border border-gray-400">Sakit</td>
                              <td className="py-2 px-3 text-center border border-gray-400">
                                <input
                                  type="number"
                                  min="0"
                                  value={item.bulan.sakit}
                                  onChange={(e) => setPenilaianDosenWali(prev => ({
                                    ...prev,
                                    keaktifan: {
                                      ...prev.keaktifan,
                                      [item.key]: {
                                        ...prev.keaktifan[item.key as keyof Keaktifan],
                                        sakit: parseInt(e.target.value) || 0,
                                      },
                                    },
                                  }))}
                                  className="w-14 border border-gray-400 rounded px-2 py-1 text-sm text-center"
                                  placeholder="0"
                                />
                              </td>
                            </tr>
                            {/* Izin Row */}
                            <tr className="border border-gray-400">
                              <td className="py-2 px-3 text-gray-800 text-sm border border-gray-400 text-center">-</td>
                              <td className="py-2 px-3 font-medium text-gray-800 text-sm border border-gray-400">Izin</td>
                              <td className="py-2 px-3 text-center border border-gray-400">
                                <input
                                  type="number"
                                  min="0"
                                  value={item.bulan.izin}
                                  onChange={(e) => setPenilaianDosenWali(prev => ({
                                    ...prev,
                                    keaktifan: {
                                      ...prev.keaktifan,
                                      [item.key]: {
                                        ...prev.keaktifan[item.key as keyof Keaktifan],
                                        izin: parseInt(e.target.value) || 0,
                                      },
                                    },
                                  }))}
                                  className="w-14 border border-gray-400 rounded px-2 py-1 text-sm text-center"
                                  placeholder="0"
                                />
                              </td>
                            </tr>
                            {/* Tanpa Keterangan Row */}
                            <tr className="border border-gray-400">
                              <td className="py-2 px-3 text-gray-800 text-sm border border-gray-400 text-center">-</td>
                              <td className="py-2 px-3 font-medium text-gray-800 text-sm border border-gray-400">Tanpa Keterangan</td>
                              <td className="py-2 px-3 text-center border border-gray-400">
                                <input
                                  type="number"
                                  min="0"
                                  value={item.bulan.tanpaKeterangan}
                                  onChange={(e) => setPenilaianDosenWali(prev => ({
                                    ...prev,
                                    keaktifan: {
                                      ...prev.keaktifan,
                                      [item.key]: {
                                        ...prev.keaktifan[item.key as keyof Keaktifan],
                                        tanpaKeterangan: parseInt(e.target.value) || 0,
                                      },
                                    },
                                  }))}
                                  className="w-14 border border-gray-400 rounded px-2 py-1 text-sm text-center"
                                  placeholder="0"
                                />
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Catatan Dosen Wali */}
              <div className="pt-6 border-t">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Catatan Dosen Wali</h3>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <textarea
                    value={penilaianDosenWali.catatan_dosen}
                    onChange={(e) => setPenilaianDosenWali(prev => ({
                      ...prev,
                      catatan_dosen: e.target.value,
                    }))}
                    placeholder="Masukkan catatan dosen wali (setiap baris akan menjadi satu poin)..."
                    className="w-full border rounded px-3 py-2 text-sm"
                    rows={4}
                  />
                  <p className="text-xs text-gray-500 mt-2">Tip: Pisahkan setiap poin dengan baris baru</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Card 2: Aspek Adab + Catatan Musyrif + Save Button */}
      {selectedSiswa && (
        <Card>
          <CardHeader>
            <CardTitle>Penilaian Dosen Wali - Aspek Adab & Catatan Musyrif</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Aspek Adab */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Aspek Adab</h3>
                <div className="space-y-4">
                  {[
                    { key: 'adab_kepada_allah', label: 'Adab Kepada Allah & Rasul-Nya', descKey: 'deskripsi_adab_allah' },
                    { key: 'adab_kepada_ilmu', label: 'Adab Kepada Ilmu & Guru', descKey: 'deskripsi_adab_ilmu' },
                    { key: 'adab_kepada_lingkungan', label: 'Adab Kepada Lingkungan', descKey: 'deskripsi_adab_lingkungan' },
                  ].map(item => (
                    <div key={item.key} className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                        <div>
                          <label className="text-sm font-medium text-gray-700 block mb-1">{item.label}</label>
                          <select
                            value={penilaianDosenWali.aspek_adab[item.key as keyof PenilaianAdab]}
                            onChange={(e) => setPenilaianDosenWali(prev => ({
                              ...prev,
                              aspek_adab: {
                                ...prev.aspek_adab,
                                [item.key]: e.target.value,
                              },
                            }))}
                            className="w-full border rounded px-3 py-2 text-sm"
                          >
                            <option value="">-- Pilih Nilai --</option>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                            <option value="D">D</option>
                          </select>
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-sm font-medium text-gray-700 block mb-1">Deskripsi</label>
                          <textarea
                            value={penilaianDosenWali.aspek_adab[item.descKey as keyof PenilaianAdab]}
                            onChange={(e) => setPenilaianDosenWali(prev => ({
                              ...prev,
                              aspek_adab: {
                                ...prev.aspek_adab,
                                [item.descKey]: e.target.value,
                              },
                            }))}
                            placeholder="Masukkan deskripsi (setiap baris akan menjadi satu poin)..."
                            className="w-full border rounded px-3 py-2 text-sm"
                            rows={2}
                          />
                          <p className="text-xs text-gray-500 mt-1">Tip: Pisahkan setiap poin dengan baris baru</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Catatan Musyrif */}
              <div className="pt-6 border-t">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Catatan dari Musyrif</h3>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <textarea
                    value={penilaianDosenWali.catatan_musyrif}
                    onChange={(e) => setPenilaianDosenWali(prev => ({
                      ...prev,
                      catatan_musyrif: e.target.value,
                    }))}
                    placeholder="Masukkan catatan dari musyrif (setiap baris akan menjadi satu poin)..."
                    className="w-full border rounded px-3 py-2 text-sm"
                    rows={4}
                  />
                  <p className="text-xs text-gray-500 mt-2">Tip: Pisahkan setiap poin dengan baris baru</p>
                </div>
              </div>

              {/* Save Button */}
              <div className="pt-6 border-t flex justify-end">
                <button
                  onClick={savePenilaianDosenWali}
                  disabled={savingPenilaian}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-6 rounded transition-colors"
                >
                  {savingPenilaian ? 'Menyimpan...' : 'Simpan Penilaian'}
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
