'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getIdNumber } from '@/lib/profile-utils'

type Profile = {
  namaLengkap: string | null
  nip: string | null
  nim: string | null
}

type Siswa = {
  id: string
  role: 'ADMIN' | 'KARYAWAN' | 'MAHASISWA' | 'GURU'
  email: string
  profileMahasiswa?: Profile | null
  profile?: Profile | null
}

type DeskripsiInput = {
  siswa_id: string
  deskripsi: string
  catatan: string
}

type Props = {
  mataKuliahId: string
  siswaList: Siswa[]
  onSuccess: () => void
  onCancel: () => void
}

export default function BulkDeskripsiInput({ mataKuliahId, siswaList, onSuccess, onCancel }: Props) {
  const [deskripsiInputs, setDeskripsiInputs] = useState<DeskripsiInput[]>(
    siswaList.map(siswa => ({
      siswa_id: siswa.id,
      deskripsi: '',
      catatan: '',
    }))
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [templateDeskripsi, setTemplateDeskripsi] = useState('')
  const [templateCatatan, setTemplateCatatan] = useState('')

  const getSiswaName = (siswa: Siswa) => {
    return siswa.profileMahasiswa?.namaLengkap || siswa.profile?.namaLengkap || siswa.email
  }

  const handleDeskripsiChange = (siswa_id: string, value: string) => {
    setDeskripsiInputs(prev =>
      prev.map(item =>
        item.siswa_id === siswa_id ? { ...item, deskripsi: value } : item
      )
    )
  }

  const handleCatatanChange = (siswa_id: string, value: string) => {
    setDeskripsiInputs(prev =>
      prev.map(item =>
        item.siswa_id === siswa_id ? { ...item, catatan: value } : item
      )
    )
  }

  const handleApplyTemplateDeskripsi = () => {
    if (!templateDeskripsi.trim()) {
      alert('Masukkan template deskripsi terlebih dahulu')
      return
    }

    setDeskripsiInputs(prev =>
      prev.map(item => ({
        ...item,
        deskripsi: templateDeskripsi,
      }))
    )
  }

  const handleApplyTemplateCatatan = () => {
    if (!templateCatatan.trim()) {
      alert('Masukkan template catatan terlebih dahulu')
      return
    }

    setDeskripsiInputs(prev =>
      prev.map(item => ({
        ...item,
        catatan: templateCatatan,
      }))
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Filter only entries with deskripsi
    const validEntries = deskripsiInputs.filter(item => item.deskripsi.trim() !== '')

    if (validEntries.length === 0) {
      setError('Minimal isi satu deskripsi')
      setLoading(false)
      return
    }

    try {
      const response = await fetch('/api/deskripsi-capaian/bulk-create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mataKuliahId,
          deskripsiList: validEntries,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert(`Berhasil! Dibuat: ${data.results.created}, Diupdate: ${data.results.updated}`)
        onSuccess()
      } else {
        setError(data.error || 'Gagal menyimpan deskripsi')
      }
    } catch (error) {
      setError('Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">Input Deskripsi & Catatan</h3>
          <Button variant="outline" onClick={onCancel}>
            Back
          </Button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded text-sm">
            {error}
          </div>
        )}

        {/* Template Section - Minimalist */}
        <div className="mb-6 border-b pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Template Deskripsi (Optional)
              </label>
              <textarea
                value={templateDeskripsi}
                onChange={(e) => setTemplateDeskripsi(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={2}
                placeholder="Apply same description to all students..."
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleApplyTemplateDeskripsi}
                className="mt-2"
              >
                Apply to All
              </Button>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Template Catatan (Optional)
              </label>
              <textarea
                value={templateCatatan}
                onChange={(e) => setTemplateCatatan(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={2}
                placeholder="Apply same notes to all students..."
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleApplyTemplateCatatan}
                className="mt-2"
              >
                Apply to All
              </Button>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
            {siswaList.map((siswa, index) => (
              <div key={siswa.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="pb-3 border-b border-gray-100 mb-3">
                      <p className="font-medium text-gray-900">{getSiswaName(siswa)}</p>
                      <p className="text-xs text-gray-500">
                        {getIdNumber(siswa)}
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Description
                        </label>
                        <textarea
                          value={deskripsiInputs.find(d => d.siswa_id === siswa.id)?.deskripsi || ''}
                          onChange={(e) => handleDeskripsiChange(siswa.id, e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          rows={3}
                          placeholder="Student achievement description..."
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Notes (Optional)
                        </label>
                        <textarea
                          value={deskripsiInputs.find(d => d.siswa_id === siswa.id)?.catatan || ''}
                          onChange={(e) => handleCatatanChange(siswa.id, e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          rows={3}
                          placeholder="Additional notes..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-2 pt-4 border-t">
            <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700">
              {loading ? 'Saving...' : 'Save All'}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
