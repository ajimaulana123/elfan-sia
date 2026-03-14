'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { getIdNumber } from '@/lib/profile-utils'
import BulkNilaiInput from './BulkNilaiInput'

type Nilai = {
  id: string
  siswa_id: string
  jenisAsesmen: 'FORMATIF' | 'KOMPETENSI' | 'PORTOFOLIO'
  nilai: number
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
  mataKuliah?: {
    id: string
    nama: string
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
  preSelectedSiswaId?: string | null
  onClose?: () => void
  onNilaiChange?: () => void
}

export default function NilaiManagement({ mataKuliahId, siswaList, preSelectedSiswaId, onClose, onNilaiChange }: Props) {
  const [nilaiList, setNilaiList] = useState<Nilai[]>([])
  const [loading, setLoading] = useState(false)
  const [showBulkModal, setShowBulkModal] = useState(false)

  useEffect(() => {
    fetchNilai()
  }, [mataKuliahId])

  const fetchNilai = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/nilai?mataKuliahId=${mataKuliahId}`)
      const data = await response.json()
      if (response.ok) {
        // Filter hanya nilai untuk mata kuliah ini
        const filteredNilai = Array.isArray(data) ? data.filter(
          (n: Nilai) => n.mataKuliah?.id === mataKuliahId
        ) : []
        setNilaiList(filteredNilai)
      }
    } catch (error) {
      console.error('Error fetching nilai:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus nilai ini?')) return

    setLoading(true)
    try {
      const response = await fetch(`/api/nilai/delete?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchNilai()
        if (onNilaiChange) {
          onNilaiChange()
        }
        alert('Nilai berhasil dihapus')
      } else {
        const error = await response.json()
        alert(error.error || 'Gagal menghapus nilai')
      }
    } catch (error) {
      console.error('Error deleting nilai:', error)
      alert('Terjadi kesalahan saat menghapus nilai')
    } finally {
      setLoading(false)
    }
  }

  const getSiswaName = (siswa: Nilai['siswa']) => {
    return siswa.profileMahasiswa?.namaLengkap || siswa.profile?.namaLengkap || siswa.email
  }

  const getJenisAsesmenLabel = (jenis: string) => {
    const labels: Record<string, string> = {
      FORMATIF: 'Formatif',
      KOMPETENSI: 'Kompetensi',
      PORTOFOLIO: 'Portofolio',
    }
    return labels[jenis] || jenis
  }

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1">
            <h4 className="font-semibold text-blue-900 mb-1">Informasi Input Nilai</h4>
            <p className="text-sm text-blue-800">
              Anda dapat menginput nilai untuk semua mahasiswa yang terdaftar di sistem. 
              Setiap mahasiswa dapat memiliki beberapa nilai dengan jenis asesmen yang berbeda 
              (Formatif, Kompetensi, Portofolio) untuk mata kuliah ini.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Daftar Nilai</h3>
        <Button onClick={() => setShowBulkModal(true)}>
          Input Nilai
        </Button>
      </div>

      {loading && !showBulkModal ? (
        <div className="text-center py-8 text-gray-500">Memuat data...</div>
      ) : nilaiList.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">
            Belum ada nilai yang diinput
          </CardContent>
        </Card>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">NIM</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Nama Siswa</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Jenis Asesmen</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Nilai</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Keterangan</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {nilaiList.map((nilai) => (
                <tr key={nilai.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{getIdNumber(nilai.siswa)}</td>
                  <td className="py-3 px-4">{getSiswaName(nilai.siswa)}</td>
                  <td className="py-3 px-4">{getJenisAsesmenLabel(nilai.jenisAsesmen)}</td>
                  <td className="py-3 px-4 font-semibold">{nilai.nilai}</td>
                  <td className="py-3 px-4">{nilai.keterangan || '-'}</td>
                  <td className="py-3 px-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(nilai.id)}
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
        <BulkNilaiInput
          mataKuliahId={mataKuliahId}
          siswaList={siswaList}
          onSuccess={() => {
            fetchNilai()
            if (onNilaiChange) {
              onNilaiChange()
            }
          }}
          onClose={() => setShowBulkModal(false)}
        />
      )}
    </div>
  )
}
