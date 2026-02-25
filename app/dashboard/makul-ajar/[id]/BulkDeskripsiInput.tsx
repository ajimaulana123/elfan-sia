'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

type Profile = {
  namaLengkap: string | null
  nip: string | null
}

type Siswa = {
  id: string
  email: string
  profile: Profile | null
}

type DeskripsiInput = {
  siswaId: string
  deskripsi: string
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
      siswaId: siswa.id,
      deskripsi: '',
    }))
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [templateDeskripsi, setTemplateDeskripsi] = useState('')

  const getSiswaName = (siswa: Siswa) => {
    return siswa.profile?.namaLengkap || siswa.email
  }

  const handleDeskripsiChange = (siswaId: string, value: string) => {
    setDeskripsiInputs(prev =>
      prev.map(item =>
        item.siswaId === siswaId ? { ...item, deskripsi: value } : item
      )
    )
  }

  const handleApplyTemplate = () => {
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
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Input Deskripsi Capaian</h3>
          <Button variant="outline" onClick={onCancel}>
            Kembali
          </Button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Template Section */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded">
          <h4 className="font-semibold mb-2">Template Deskripsi (Opsional)</h4>
          <p className="text-sm text-gray-600 mb-3">
            Isi template untuk diterapkan ke semua siswa, lalu edit individual jika diperlukan
          </p>
          <textarea
            value={templateDeskripsi}
            onChange={(e) => setTemplateDeskripsi(e.target.value)}
            className="w-full px-3 py-2 border rounded-md mb-2"
            rows={3}
            placeholder="Contoh: Siswa menunjukkan pemahaman yang baik dalam mata kuliah ini..."
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleApplyTemplate}
          >
            Terapkan ke Semua Siswa
          </Button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 max-h-[500px] overflow-y-auto">
            {siswaList.map((siswa, index) => (
              <div key={siswa.id} className="border rounded-lg p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center font-semibold text-blue-700">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="mb-2">
                      <p className="font-semibold">{getSiswaName(siswa)}</p>
                      <p className="text-sm text-gray-500">
                        {siswa.profile?.nip || siswa.email}
                      </p>
                    </div>
                    <textarea
                      value={deskripsiInputs.find(d => d.siswaId === siswa.id)?.deskripsi || ''}
                      onChange={(e) => handleDeskripsiChange(siswa.id, e.target.value)}
                      className="w-full px-3 py-2 border rounded-md"
                      rows={3}
                      placeholder="Tuliskan deskripsi capaian untuk siswa ini..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-2">
            <Button type="submit" disabled={loading}>
              {loading ? 'Menyimpan...' : 'Simpan Semua Deskripsi'}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Batal
            </Button>
          </div>

          <p className="text-sm text-gray-500 mt-2">
            * Hanya deskripsi yang diisi yang akan disimpan. Kosongkan jika tidak ingin mengisi untuk siswa tertentu.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
