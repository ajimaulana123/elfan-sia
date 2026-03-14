'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { getIdNumber } from '@/lib/profile-utils'
import BulkPresensiInput from './BulkPresensiInput'
import BulkPresensiSchedule from './BulkPresensiSchedule'
import ImportPresensiExcel from './ImportPresensiExcel'

type Presensi = {
  id: string
  siswa_id: string
  tanggal: string
  status: 'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA'
  keterangan: string | null
  createdAt: string
  updatedAt: string
  siswa: {
    role: 'ADMIN' | 'KARYAWAN' | 'MAHASISWA' | 'GURU'
    email: string
    profileMahasiswa?: {
      namaLengkap: string | null
      nip: string | null
      nim: string | null
    } | null
    profile?: {
      namaLengkap: string | null
      nip: string | null
      nim: string | null
    } | null
  }
}

type Siswa = {
  id: string
  role: 'ADMIN' | 'KARYAWAN' | 'MAHASISWA' | 'GURU'
  email: string
  profileMahasiswa?: {
    namaLengkap: string | null
    nip: string | null
    nim: string | null
  } | null
  profile?: {
    namaLengkap: string | null
    nip: string | null
    nim: string | null
  } | null
}

type Props = {
  mataKuliahId: string
  siswaList: Siswa[]
  onPresensiChange?: () => void
}

export default function PresensiManagement({ mataKuliahId, siswaList, onPresensiChange }: Props) {
  const [presensiList, setPresensiList] = useState<Presensi[]>([])
  const [loading, setLoading] = useState(false)
  const [showBulkModal, setShowBulkModal] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showImportModal, setShowImportModal] = useState(false)
  const [filterTanggal, setFilterTanggal] = useState<string>('')

  useEffect(() => {
    fetchPresensi()
  }, [mataKuliahId, filterTanggal])

  const fetchPresensi = async () => {
    setLoading(true)
    try {
      let url = `/api/presensi?mataKuliahId=${mataKuliahId}`
      if (filterTanggal) {
        url += `&tanggal=${filterTanggal}`
      }
      const response = await fetch(url)
      const data = await response.json()
      if (response.ok) {
        setPresensiList(data)
      }
    } catch (error) {
      console.error('Error fetching presensi:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus presensi ini?')) return

    setLoading(true)
    try {
      const response = await fetch(`/api/presensi/delete?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchPresensi()
        if (onPresensiChange) {
          onPresensiChange()
        }
        alert('Presensi berhasil dihapus')
      } else {
        const error = await response.json()
        alert(error.error || 'Gagal menghapus presensi')
      }
    } catch (error) {
      console.error('Error deleting presensi:', error)
      alert('Terjadi kesalahan saat menghapus presensi')
    } finally {
      setLoading(false)
    }
  }

  const getSiswaName = (siswa: Presensi['siswa']) => {
    return siswa.profileMahasiswa?.namaLengkap || siswa.profile?.namaLengkap || siswa.email
  }

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      HADIR: 'bg-green-100 text-green-800',
      SAKIT: 'bg-yellow-100 text-yellow-800',
      IZIN: 'bg-blue-100 text-blue-800',
      ALFA: 'bg-red-100 text-red-800',
    }
    const labels: Record<string, string> = {
      HADIR: 'Hadir',
      SAKIT: 'Sakit',
      IZIN: 'Izin',
      ALFA: 'Alfa',
    }
    return (
      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    )
  }

  // Get unique tanggal
  const tanggalList = Array.from(new Set(presensiList.map(p => p.tanggal))).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())

  const formatTanggal = (tanggal: string) => {
    return new Date(tanggal).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <div className="flex-1">
            <h4 className="font-semibold text-blue-900 mb-1">Informasi Presensi</h4>
            <p className="text-sm text-blue-800">
              Anda dapat menginput presensi untuk semua mahasiswa per tanggal. 
              Status: Hadir (hijau), Sakit (kuning), Izin (biru), Alfa (merah).
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold">Daftar Presensi</h3>
          <select
            value={filterTanggal}
            onChange={(e) => setFilterTanggal(e.target.value)}
            className="border rounded-md px-3 py-1 text-sm"
          >
            <option value="">Semua Tanggal</option>
            {tanggalList.map(t => (
              <option key={t} value={t}>{formatTanggal(t)}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            onClick={() => setShowImportModal(true)}
            variant="outline"
            className="border-green-600 text-green-600 hover:bg-green-50"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            Import from Excel
          </Button>
          <Button 
            onClick={() => setShowScheduleModal(true)}
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Schedule Attendance
          </Button>
          <Button onClick={() => setShowBulkModal(true)}>
            Input Presensi
          </Button>
        </div>
      </div>

      {loading && !showBulkModal ? (
        <div className="text-center py-8 text-gray-500">Memuat data...</div>
      ) : presensiList.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">
            Belum ada presensi yang diinput
          </CardContent>
        </Card>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Tanggal</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">NIM</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Nama Siswa</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Keterangan</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {presensiList.map((presensi) => (
                <tr key={presensi.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-semibold">{formatTanggal(presensi.tanggal)}</td>
                  <td className="py-3 px-4">{getIdNumber(presensi.siswa)}</td>
                  <td className="py-3 px-4">{getSiswaName(presensi.siswa)}</td>
                  <td className="py-3 px-4">{getStatusBadge(presensi.status)}</td>
                  <td className="py-3 px-4">{presensi.keterangan || '-'}</td>
                  <td className="py-3 px-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(presensi.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Bulk Input Modal */}
      {showBulkModal && (
        <BulkPresensiInput
          mataKuliahId={mataKuliahId}
          siswaList={siswaList}
          onSuccess={() => {
            fetchPresensi()
            if (onPresensiChange) {
              onPresensiChange()
            }
          }}
          onClose={() => setShowBulkModal(false)}
        />
      )}

      {/* Schedule Attendance Modal */}
      {showScheduleModal && (
        <BulkPresensiSchedule
          mataKuliahId={mataKuliahId}
          siswaList={siswaList}
          onSuccess={() => {
            fetchPresensi()
            if (onPresensiChange) {
              onPresensiChange()
            }
          }}
          onClose={() => setShowScheduleModal(false)}
        />
      )}

      {/* Import from Excel Modal */}
      {showImportModal && (
        <ImportPresensiExcel
          mataKuliahId={mataKuliahId}
          siswaList={siswaList.map(s => ({
            id: s.id,
            namaLengkap: s.profileMahasiswa?.namaLengkap || s.profile?.namaLengkap || s.email,
            nip: getIdNumber(s)
          }))}
          onSuccess={() => {
            fetchPresensi()
            if (onPresensiChange) {
              onPresensiChange()
            }
          }}
          onClose={() => setShowImportModal(false)}
        />
      )}
    </div>
  )
}
