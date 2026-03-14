'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getIdNumber } from '@/lib/profile-utils'
import BulkDeskripsiInput from './BulkDeskripsiInput'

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

type DeskripsiCapaian = {
  id: string
  siswa_id: string
  mataKuliahId: string
  guruId: string
  deskripsi: string
  catatan: string | null
  createdAt: string
  updatedAt: string
  siswa: {
    role: 'ADMIN' | 'KARYAWAN' | 'MAHASISWA' | 'GURU'
    email: string
    profileMahasiswa?: Profile | null
    profile?: Profile | null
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
  const [catatan, setCatatan] = useState('')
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
          catatan,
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
    setSelectedSiswa(item.siswa_id)
    setDeskripsi(item.deskripsi)
    setCatatan(item.catatan || '')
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
    setCatatan('')
    setEditingId(null)
  }

  const getSiswaName = (siswa: { email: string; profileMahasiswa?: Profile | null; profile?: Profile | null }) => {
    return siswa.profileMahasiswa?.namaLengkap || siswa.profile?.namaLengkap || siswa.email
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
          className="bg-blue-600 hover:bg-blue-700"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Input Deskripsi & Catatan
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
            <h3 className="text-lg font-semibold mb-4">Edit Deskripsi & Catatan</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Student
                </label>
                <input
                  type="text"
                  value={siswaList.find(s => s.id === selectedSiswa)?.profileMahasiswa?.namaLengkap || siswaList.find(s => s.id === selectedSiswa)?.profile?.namaLengkap || ''}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-600 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={deskripsi}
                    onChange={(e) => setDeskripsi(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    placeholder="Student achievement description..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    placeholder="Additional notes..."
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700">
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
          <h3 className="text-lg font-semibold mb-4">Daftar Deskripsi & Catatan</h3>

          {deskripsiList.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              Belum ada deskripsi & catatan yang ditambahkan
            </p>
          ) : (
            <div className="space-y-3">
              {deskripsiList.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {getSiswaName(item.siswa)}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {getIdNumber(item.siswa)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleEdit(item)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white"
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleDelete(item.id)}
                        variant="destructive"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-gray-50 rounded-md p-3">
                      <p className="text-xs font-medium text-gray-600 mb-1">Description</p>
                      <p className="text-sm text-gray-800 whitespace-pre-wrap">{item.deskripsi}</p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-md p-3">
                      <p className="text-xs font-medium text-gray-600 mb-1">Notes</p>
                      {item.catatan ? (
                        <p className="text-sm text-gray-800 whitespace-pre-wrap">{item.catatan}</p>
                      ) : (
                        <p className="text-sm text-gray-400 italic">No notes</p>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-400 mt-3">
                    Last updated: {new Date(item.updatedAt).toLocaleString('id-ID')}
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
