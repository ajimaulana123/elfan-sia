'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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

type NilaiInput = {
  siswa_id: string
  nilai: string
}

export default function BulkNilaiInput({ mataKuliahId, siswaList, onSuccess, onClose }: Props) {
  const [jenisAsesmen, setJenisAsesmen] = useState<'FORMATIF' | 'KOMPETENSI' | 'PORTOFOLIO'>('FORMATIF')
  const [nilaiInputs, setNilaiInputs] = useState<NilaiInput[]>(
    siswaList.map(siswa => ({ siswa_id: siswa.id, nilai: '' }))
  )
  const [loading, setLoading] = useState(false)

  const handleNilaiChange = (siswa_id: string, nilai: string) => {
    setNilaiInputs(prev =>
      prev.map(item =>
        item.siswa_id === siswa_id ? { ...item, nilai } : item
      )
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Filter hanya siswa yang diisi nilainya
      const validInputs = nilaiInputs.filter(item => item.nilai.trim() !== '')

      if (validInputs.length === 0) {
        alert('Minimal isi nilai untuk 1 siswa')
        setLoading(false)
        return
      }

      // Validasi semua nilai
      for (const input of validInputs) {
        const nilaiValue = parseFloat(input.nilai)
        if (isNaN(nilaiValue) || nilaiValue < 0 || nilaiValue > 100) {
          alert('Semua nilai harus berupa angka antara 0-100')
          setLoading(false)
          return
        }
      }

      // Kirim request untuk setiap siswa
      const promises = validInputs.map(input =>
        fetch('/api/nilai/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            siswa_id: input.siswa_id,
            mataKuliahId,
            jenisAsesmen,
            nilai: parseFloat(input.nilai),
          }),
        })
      )

      const results = await Promise.all(promises)
      const failedCount = results.filter(r => !r.ok).length

      if (failedCount === 0) {
        alert(`Berhasil menyimpan ${validInputs.length} nilai`)
        onSuccess()
        onClose()
      } else {
        alert(`${validInputs.length - failedCount} nilai berhasil disimpan, ${failedCount} gagal`)
        onSuccess()
      }
    } catch (error) {
      console.error('Error saving nilai:', error)
      alert('Terjadi kesalahan saat menyimpan nilai')
    } finally {
      setLoading(false)
    }
  }

  const getSiswaName = (siswa: Siswa) => {
    return siswa.profileMahasiswa?.namaLengkap || siswa.profile?.namaLengkap || siswa.email
  }

  const fillAllWithValue = () => {
    const value = prompt('Masukkan nilai untuk semua siswa (0-100):')
    if (value !== null) {
      const numValue = parseFloat(value)
      if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
        setNilaiInputs(prev =>
          prev.map(item => ({ ...item, nilai: value }))
        )
      } else {
        alert('Nilai harus berupa angka antara 0-100')
      }
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl my-8 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Input Nilai Bersamaan</h3>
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
                Jenis Asesmen <span className="text-red-500">*</span>
              </label>
              <select
                value={jenisAsesmen}
                onChange={(e) => setJenisAsesmen(e.target.value as 'FORMATIF' | 'KOMPETENSI' | 'PORTOFOLIO')}
                className="w-full border rounded-md px-3 py-2"
                required
              >
                <option value="FORMATIF">Formatif</option>
                <option value="KOMPETENSI">Kompetensi</option>
                <option value="PORTOFOLIO">Portofolio</option>
              </select>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={fillAllWithValue}
            >
              Isi Semua dengan Nilai Sama
            </Button>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">No</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">NIM</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Nama Siswa</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 w-32">Nilai (0-100)</th>
                </tr>
              </thead>
              <tbody>
                {siswaList.map((siswa, index) => {
                  const nilaiInput = nilaiInputs.find(n => n.siswa_id === siswa.id)
                  return (
                    <tr key={siswa.id} className="border-t hover:bg-gray-50">
                      <td className="py-3 px-4">{index + 1}</td>
                      <td className="py-3 px-4">{getIdNumber(siswa)}</td>
                      <td className="py-3 px-4">{getSiswaName(siswa)}</td>
                      <td className="py-3 px-4">
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          max="100"
                          value={nilaiInput?.nilai || ''}
                          onChange={(e) => handleNilaiChange(siswa.id, e.target.value)}
                          placeholder="0-100"
                          className="w-full"
                        />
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
              <li>Kosongkan nilai jika siswa tidak perlu dinilai</li>
              <li>Gunakan tombol "Isi Semua" untuk mengisi nilai yang sama untuk semua siswa</li>
              <li>Nilai harus antara 0-100</li>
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
              {loading ? 'Saving...' : 'Save All Grades'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
