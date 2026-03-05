'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

type MataKuliah = {
  id: string
  code: string | null
  nama: string
  sks: number | null
  blokKe: string | null
  status: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
}

export default function MataKuliahList({ refreshTrigger }: { refreshTrigger?: number }) {
  const [mataKuliah, setMataKuliah] = useState<MataKuliah[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<Partial<MataKuliah>>({})
  const [actionLoading, setActionLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchMataKuliah()
  }, [refreshTrigger])

  const fetchMataKuliah = async () => {
    setLoading(true)
    // Don't show error during auto-refresh, only log it
    try {
      const response = await fetch('/api/matakuliah')
      const result = await response.json()

      if (response.ok && result.success) {
        setMataKuliah(result.mataKuliah)
        setError('') // Clear any previous errors
      } else {
        console.error('Failed to fetch mata kuliah:', result.message)
        // Only set error if it's not an auto-refresh
        if (mataKuliah.length === 0) {
          setError(result.message || 'Gagal memuat data mata kuliah')
        }
      }
    } catch (error) {
      console.error('Error fetching mata kuliah:', error)
      // Only set error if it's not an auto-refresh
      if (mataKuliah.length === 0) {
        setError('Terjadi kesalahan saat memuat data')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (mk: MataKuliah) => {
    setEditingId(mk.id)
    setEditData({
      code: mk.code,
      nama: mk.nama,
      sks: mk.sks,
      blokKe: mk.blokKe,
      status: mk.status,
    })
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditData({})
  }

  const handleSaveEdit = async (id: string) => {
    setActionLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch('/api/matakuliah/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...editData }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSuccess('Mata kuliah berhasil diupdate!')
        setEditingId(null)
        setEditData({})
        await fetchMataKuliah()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message || 'Gagal update mata kuliah')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Terjadi kesalahan saat update mata kuliah.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleDelete = async (id: string, nama: string) => {
    if (!confirm(`Yakin ingin menghapus mata kuliah "${nama}"?`)) {
      return
    }

    setActionLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch('/api/matakuliah/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSuccess('Mata kuliah berhasil dihapus!')
        await fetchMataKuliah()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message || 'Gagal menghapus mata kuliah')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Terjadi kesalahan saat menghapus mata kuliah.')
    } finally {
      setActionLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daftar Mata Kuliah</CardTitle>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md mb-4">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-50 text-green-700 text-sm p-3 rounded-md mb-4">
            {success}
          </div>
        )}
        
        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Memuat data...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {mataKuliah.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                Belum ada data mata kuliah
              </p>
            ) : (
              <div className="space-y-3">
                {mataKuliah.map((mk) => (
                  <div
                    key={mk.id}
                    className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    {editingId === mk.id ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs text-gray-600">Kode</label>
                            <Input
                              value={editData.code || ''}
                              onChange={(e) =>
                                setEditData({ ...editData, code: e.target.value })
                              }
                              placeholder="MK001"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-gray-600">Nama *</label>
                            <Input
                              value={editData.nama || ''}
                              onChange={(e) =>
                                setEditData({ ...editData, nama: e.target.value })
                              }
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <label className="text-xs text-gray-600">SKS</label>
                            <Input
                              type="number"
                              min="1"
                              value={editData.sks || ''}
                              onChange={(e) =>
                                setEditData({ 
                                  ...editData, 
                                  sks: e.target.value ? parseInt(e.target.value) : null 
                                })
                              }
                            />
                          </div>
                          <div>
                            <label className="text-xs text-gray-600">Blok Ke</label>
                            <Input
                              value={editData.blokKe || ''}
                              onChange={(e) =>
                                setEditData({ ...editData, blokKe: e.target.value })
                              }
                            />
                          </div>
                          <div>
                            <label className="text-xs text-gray-600">Status *</label>
                            <select
                              value={editData.status ? 'true' : 'false'}
                              onChange={(e) =>
                                setEditData({
                                  ...editData,
                                  status: e.target.value === 'true',
                                })
                              }
                              className="w-full px-3 py-2 border rounded-md text-sm"
                            >
                              <option value="true">Active</option>
                              <option value="false">Inactive</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleSaveEdit(mk.id)}
                            disabled={actionLoading}
                          >
                            {actionLoading ? 'Saving...' : 'Save'}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={handleCancelEdit}
                            disabled={actionLoading}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-1">
                            {mk.code && (
                              <span className="text-sm font-mono font-semibold text-gray-700 bg-gray-100 px-2 py-1 rounded">
                                {mk.code}
                              </span>
                            )}
                            <h3 className="font-semibold text-lg text-gray-900">
                              {mk.nama}
                            </h3>
                          </div>
                          
                          <div className="flex items-center gap-4 mt-2">
                            {mk.sks && (
                              <span className="text-sm text-gray-600">
                                <span className="font-medium">{mk.sks}</span> SKS
                              </span>
                            )}
                            {mk.blokKe && (
                              <span className="text-sm text-gray-600">
                                Blok Dwi Wulan <span className="font-medium">{mk.blokKe}</span>
                              </span>
                            )}
                            <Badge 
                              variant={mk.status ? 'default' : 'secondary'}
                              className={mk.status ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-gray-100 text-gray-600 hover:bg-gray-100'}
                            >
                              {mk.status ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex gap-2 flex-shrink-0">
                          <Button
                            size="sm"
                            onClick={() => handleEdit(mk)}
                            disabled={actionLoading}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white"
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(mk.id, mk.nama)}
                            disabled={actionLoading}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
