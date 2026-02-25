'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import BulkDeskripsiInput from './BulkDeskripsiInput'

type Profile = {
  namaLengkap: string | null
  nip: string | null
}

type Siswa = {
  id: string
  email: string
  profile: Profile | null
}

type DeskripsiCapaian = {
  id: string
  siswaId: string
  mataKuliahId: string
  guruId: string
  deskripsi: string
  createdAt: string
  updatedAt: string
  siswa: {
    email: string
    profile: Profile | null
  }
}

type Props = {
  mataKuliahId: string
  siswaList: Siswa[]
}

export default function DeskripsiCapaianManagement({ mataKuliahId, siswaList }: Props) {
  const [deskripsiList, setDeskripsiList] = useState<DeskripsiCapaian[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedSiswa, setSelectedSiswa] = useState<string>('')
  const [deskripsi, setDeskripsi] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showBulkInput, setShowBulkInput] = useState(false)

  useEffect(() => {
    fetchDeskripsi()
  }, [mataKuliahId])

  const fetchDeskripsi = async () => {
    try {
      const response = await fetch(`/api/deskripsi-capaian?mataKuliahId=${mataKuliahId}`)
      const data = await response.json()
      if (response.ok) {
        setDeskripsiList(data)
      }
    } catch (error) {
      console.error('Error fetching deskripsi:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      // Only update (no create)
      const response = await fetch('/api/deskripsi-capaian/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingId,
          deskripsi,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess('Deskripsi capaian berhasil diperbarui')
        resetForm()
        fetchDeskripsi()
      } else {
        setError(data.error || 'Gagal memperbarui deskripsi')
      }
    } catch (error) {
      setError('Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (item: DeskripsiCapaian) => {
    setEditingId(item.id)
    setSelectedSiswa(item.siswaId)
    setDeskripsi(item.deskripsi)
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus deskripsi capaian ini?')) return

    setLoading(true)
    try {
      const response = await fetch(`/api/deskripsi-capaian/delete?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setSuccess('Deskripsi capaian berhasil dihapus')
        fetchDeskripsi()
      } else {
        const data = await response.json()
        setError(data.error || 'Gagal menghapus deskripsi')
      }
    } catch (error) {
      setError('Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setSelectedSiswa('')
    setDeskripsi('')
    setEditingId(null)
  }

  const getSiswaName = (siswa: { email: string; profile: Profile | null }) => {
    return siswa.profile?.namaLengkap || siswa.email
  }

  const handleBulkSuccess = () => {
    setShowBulkInput(false)
    fetchDeskripsi()
    setSuccess('Deskripsi capaian berhasil disimpan secara bersamaan')
  }

  if (showBulkInput) {
    return (
      <BulkDeskripsiInput
        mataKuliahId={mataKuliahId}
        siswaList={siswaList}
        onSuccess={handleBulkSuccess}
        onCancel={() => setShowBulkInput(false)}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Bulk Input Button */}
      <div className="flex justify-end">
        <Button
          onClick={() => setShowBulkInput(true)}
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Input Deskripsi
        </Button>
      </div>

      {/* Success/Error Messages */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded">
          {error}
        </div>
      )}

      {success && (
        <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded">
          {success}
        </div>
      )}

      {/* Edit Form Modal (only shown when editing) */}
      {editingId && (
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Edit Deskripsi Capaian</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Siswa
                </label>
                <input
                  type="text"
                  value={siswaList.find(s => s.id === selectedSiswa)?.profile?.namaLengkap || ''}
                  disabled
                  className="w-full px-3 py-2 border rounded-md bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Deskripsi Capaian <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                  rows={6}
                  placeholder="Tuliskan deskripsi capaian siswa untuk mata kuliah ini..."
                  required
                />
              </div>

              <div className="flex gap-2">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : 'Update'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* List */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold mb-4">Daftar Deskripsi Capaian</h3>

          {deskripsiList.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              Belum ada deskripsi capaian yang ditambahkan
            </p>
          ) : (
            <div className="space-y-4">
              {deskripsiList.map((item) => (
                <div key={item.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold">
                        {getSiswaName(item.siswa)}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {item.siswa.profile?.nip || item.siswa.email}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(item)}
                        className="text-yellow-600 hover:text-yellow-700"
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap">{item.deskripsi}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    Terakhir diupdate: {new Date(item.updatedAt).toLocaleString('id-ID')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
