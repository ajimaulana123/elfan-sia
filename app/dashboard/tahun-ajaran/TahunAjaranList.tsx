'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

type TahunAjaran = {
  id: string
  tahun: string
  semester: string
  tanggal_mulai: string
  tanggal_selesai: string
  is_active: boolean
  keterangan: string | null
  created_at: string
}

export default function TahunAjaranList({ refreshKey }: { refreshKey: number }) {
  const [tahunAjarans, setTahunAjarans] = useState<TahunAjaran[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<Partial<TahunAjaran>>({})

  useEffect(() => {
    fetchTahunAjarans()
  }, [refreshKey])

  const fetchTahunAjarans = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/tahun-ajaran')
      const result = await response.json()

      if (response.ok && result.success) {
        setTahunAjarans(result.tahunAjaran)
      }
    } catch (error) {
      console.error('Error fetching tahun ajaran:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (tahunAjaran: TahunAjaran) => {
    setEditingId(tahunAjaran.id)
    setEditData({
      tahun: tahunAjaran.tahun,
      semester: tahunAjaran.semester,
      tanggal_mulai: tahunAjaran.tanggal_mulai,
      tanggal_selesai: tahunAjaran.tanggal_selesai,
      is_active: tahunAjaran.is_active,
      keterangan: tahunAjaran.keterangan,
    })
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditData({})
  }

  const handleSaveEdit = async (id: string) => {
    try {
      const response = await fetch('/api/tahun-ajaran/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          id, 
          tahun: editData.tahun,
          semester: editData.semester,
          tanggalMulai: editData.tanggal_mulai,
          tanggalSelesai: editData.tanggal_selesai,
          is_active: editData.is_active,
          keterangan: editData.keterangan,
        }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setEditingId(null)
        setEditData({})
        await fetchTahunAjarans()
        alert('Academic year successfully updated!')
      } else {
        alert(result.message || 'Failed to update academic year')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('An error occurred while updating academic year')
    }
  }

  const handleDelete = async (id: string, tahun: string, semester: string) => {
    if (!confirm(`Are you sure you want to delete "${tahun} - ${semester}"?`)) {
      return
    }

    try {
      const response = await fetch('/api/tahun-ajaran/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        await fetchTahunAjarans()
        alert('Academic year successfully deleted!')
      } else {
        alert(result.message || 'Failed to delete academic year')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('An error occurred while deleting academic year')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Academic Year List</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Loading data...</p>
          </div>
        ) : tahunAjarans.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No academic year data yet
          </p>
        ) : (
          <div className="space-y-3">
            {tahunAjarans.map((tahunAjaran) => (
              <div
                key={tahunAjaran.id}
                className="border rounded-lg p-4 hover:shadow-sm transition-all"
              >
                {editingId === tahunAjaran.id ? (
                  // Edit Mode
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-gray-700">Academic Year *</label>
                        <Input
                          value={editData.tahun || ''}
                          onChange={(e) =>
                            setEditData({ ...editData, tahun: e.target.value })
                          }
                          placeholder="2024/2025"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-700">Semester *</label>
                        <select
                          value={editData.semester || ''}
                          onChange={(e) =>
                            setEditData({ ...editData, semester: e.target.value })
                          }
                          className="w-full px-3 py-2 border rounded-md text-sm mt-1"
                        >
                          <option value="Dwi Wulan 1">Dwi Wulan 1</option>
                          <option value="Dwi Wulan 2">Dwi Wulan 2</option>
                          <option value="Dwi Wulan 3">Dwi Wulan 3</option>
                          <option value="Dwi Wulan 4">Dwi Wulan 4</option>
                          <option value="Dwi Wulan 5">Dwi Wulan 5</option>
                          <option value="Dwi Wulan 6">Dwi Wulan 6</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-gray-700">Start Date *</label>
                        <Input
                          type="date"
                          value={editData.tanggal_mulai || ''}
                          onChange={(e) =>
                            setEditData({ ...editData, tanggal_mulai: e.target.value })
                          }
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-700">End Date *</label>
                        <Input
                          type="date"
                          value={editData.tanggal_selesai || ''}
                          onChange={(e) =>
                            setEditData({ ...editData, tanggal_selesai: e.target.value })
                          }
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-gray-700">Status *</label>
                      <select
                        value={editData.is_active ? 'true' : 'false'}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            is_active: e.target.value === 'true',
                          })
                        }
                        className="w-full px-3 py-2 border rounded-md text-sm mt-1"
                      >
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-gray-700">Notes</label>
                      <textarea
                        value={editData.keterangan || ''}
                        onChange={(e) =>
                          setEditData({ ...editData, keterangan: e.target.value })
                        }
                        rows={2}
                        className="w-full px-3 py-2 border rounded-md text-sm mt-1"
                      />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        onClick={() => handleSaveEdit(tahunAjaran.id)}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <h3 className="font-semibold text-lg">
                          {tahunAjaran.tahun}
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          {tahunAjaran.semester}
                        </Badge>
                        {tahunAjaran.is_active && (
                          <Badge className="bg-green-600">
                            Active
                          </Badge>
                        )}
                      </div>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p>
                          📅 {formatDate(tahunAjaran.tanggal_mulai)} - {formatDate(tahunAjaran.tanggal_selesai)}
                        </p>
                        {tahunAjaran.keterangan && (
                          <p className="text-xs italic">
                            {tahunAjaran.keterangan}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 flex-shrink-0">
                      <Button
                        size="sm"
                        onClick={() => handleEdit(tahunAjaran)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white"
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(tahunAjaran.id, tahunAjaran.tahun, tahunAjaran.semester)}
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
      </CardContent>
    </Card>
  )
}
