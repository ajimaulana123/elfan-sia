'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { getIdNumber } from '@/lib/profile-utils'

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
  onSuccess: () => void
  onClose: () => void
}

type PresensiInput = {
  siswa_id: string
  status: 'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA' | ''
}

export default function BulkPresensiInput({ mataKuliahId, siswaList, onSuccess, onClose }: Props) {
  const [tanggal, setTanggal] = useState('')
  const [presensiInputs, setPresensiInputs] = useState<PresensiInput[]>(
    siswaList.map(siswa => ({ siswa_id: siswa.id, status: '' }))
  )
  const [loading, setLoading] = useState(false)

  const handleStatusChange = (siswa_id: string, status: 'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA' | '') => {
    setPresensiInputs(prev =>
      prev.map(item =>
        item.siswa_id === siswa_id ? { ...item, status } : item
      )
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (!tanggal) {
        alert('Tanggal harus diisi')
        setLoading(false)
        return
      }

      // Filter hanya siswa yang diisi statusnya
      const validInputs = presensiInputs.filter(item => item.status !== '')

      if (validInputs.length === 0) {
        alert('Minimal isi status untuk 1 siswa')
        setLoading(false)
        return
      }

      // Kirim request untuk setiap siswa
      const promises = validInputs.map(input =>
        fetch('/api/presensi/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            siswa_id: input.siswa_id,
            mataKuliahId,
            tanggal,
            status: input.status,
          }),
        })
      )

      const results = await Promise.all(promises)
      const failedCount = results.filter(r => !r.ok).length

      if (failedCount === 0) {
        alert(`Berhasil menyimpan ${validInputs.length} presensi`)
        onSuccess()
        onClose()
      } else {
        alert(`${validInputs.length - failedCount} presensi berhasil disimpan, ${failedCount} gagal`)
        onSuccess()
      }
    } catch (error) {
      console.error('Error saving presensi:', error)
      alert('Terjadi kesalahan saat menyimpan presensi')
    } finally {
      setLoading(false)
    }
  }

  const getSiswaName = (siswa: Siswa) => {
    return siswa.profileMahasiswa?.namaLengkap || siswa.profile?.namaLengkap || siswa.email
  }

  const fillAllWithStatus = (status: 'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA') => {
    setPresensiInputs(prev =>
      prev.map(item => ({ ...item, status }))
    )
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      HADIR: 'bg-green-500',
      SAKIT: 'bg-yellow-500',
      IZIN: 'bg-blue-500',
      ALFA: 'bg-red-500',
    }
    return colors[status] || 'bg-gray-300'
  }

  // Calculate status counts
  const statusCounts = {
    HADIR: presensiInputs.filter(p => p.status === 'HADIR').length,
    SAKIT: presensiInputs.filter(p => p.status === 'SAKIT').length,
    IZIN: presensiInputs.filter(p => p.status === 'IZIN').length,
    ALFA: presensiInputs.filter(p => p.status === 'ALFA').length,
    EMPTY: presensiInputs.filter(p => p.status === '').length,
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl my-8 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Input Presensi</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Tanggal <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full border rounded-md px-3 py-2"
                required
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                type="button"
                variant="outline"
                onClick={() => fillAllWithStatus('HADIR')}
                className="bg-green-50 hover:bg-green-100 text-sm"
              >
                Semua Hadir
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => fillAllWithStatus('SAKIT')}
                className="bg-yellow-50 hover:bg-yellow-100 text-sm"
              >
                Semua Sakit
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => fillAllWithStatus('IZIN')}
                className="bg-blue-50 hover:bg-blue-100 text-sm"
              >
                Semua Izin
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => fillAllWithStatus('ALFA')}
                className="bg-red-50 hover:bg-red-100 text-sm"
              >
                Semua Alfa
              </Button>
            </div>
          </div>

          {/* Status Counter */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">Summary:</span>
                <div className="flex gap-3">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm font-semibold text-green-700">
                      Hadir: {statusCounts.HADIR}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-sm font-semibold text-yellow-700">
                      Sakit: {statusCounts.SAKIT}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm font-semibold text-blue-700">
                      Izin: {statusCounts.IZIN}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm font-semibold text-red-700">
                      Alfa: {statusCounts.ALFA}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">Not filled: {statusCounts.EMPTY}</span> / Total: {siswaList.length}
              </div>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">No</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">NIM</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Nama Siswa</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {siswaList.map((siswa, index) => {
                  const presensiInput = presensiInputs.find(p => p.siswa_id === siswa.id)
                  return (
                    <tr key={siswa.id} className="border-t hover:bg-gray-50">
                      <td className="py-3 px-4">{index + 1}</td>
                      <td className="py-3 px-4">{getIdNumber(siswa)}</td>
                      <td className="py-3 px-4">{getSiswaName(siswa)}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          {(['HADIR', 'SAKIT', 'IZIN', 'ALFA'] as const).map((status) => (
                            <button
                              key={status}
                              type="button"
                              onClick={() => handleStatusChange(siswa.id, status)}
                              className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                                presensiInput?.status === status
                                  ? `${getStatusColor(status)} text-white`
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              {status === 'HADIR' && 'Hadir'}
                              {status === 'SAKIT' && 'Sakit'}
                              {status === 'IZIN' && 'Izin'}
                              {status === 'ALFA' && 'Alfa'}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="text-sm text-gray-600">
            <p>Tips:</p>
            <ul className="list-disc list-inside">
              <li>Kosongkan status jika siswa tidak perlu diisi presensinya</li>
              <li>Gunakan tombol "Semua [Status]" untuk mengisi status yang sama untuk semua siswa</li>
              <li>Klik tombol status untuk mengubah presensi per siswa</li>
              <li>Tanggal yang sama tidak bisa diinput dua kali untuk siswa yang sama</li>
            </ul>
          </div>

          <div className="flex gap-2 justify-end pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save All Attendance'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
