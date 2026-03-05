'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

type Prodi = {
  id: string
  code: string | null
  nama: string
  jenjang: string
  status: boolean
  createdAt: Date
  updatedAt: Date
}

export default function ProdiList({ refreshKey }: { refreshKey: number }) {
  const [prodis, setProdis] = useState<Prodi[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<Partial<Prodi>>({})

  useEffect(() => {
    fetchProdis()
  }, [refreshKey])

  const fetchProdis = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/prodi')
      const result = await response.json()

      if (response.ok && result.success) {
        setProdis(result.prodis)
      }
    } catch (error) {
      console.error('Error fetching prodis:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (prodi: Prodi) => {
    setEditingId(prodi.id)
    setEditData({
      code: prodi.code,
      nama: prodi.nama,
      jenjang: prodi.jenjang,
      status: prodi.status,
    })
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditData({})
  }

  const handleSaveEdit = async (id: string) => {
    try {
      const response = await fetch('/api/prodi/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...editData }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setEditingId(null)
        setEditData({})
        await fetchProdis()
        alert('Program Studi successfully updated!')
      } else {
        alert(result.message || 'Failed to update Program Studi')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('An error occurred while updating Program Studi')
    }
  }

  const handleDelete = async (id: string, nama: string) => {
    if (!confirm(`Are you sure you want to delete "${nama}"?`)) {
      return
    }

    try {
      const response = await fetch('/api/prodi/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        await fetchProdis()
        alert('Program Studi successfully deleted!')
      } else {
        alert(result.message || 'Failed to delete Program Studi')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('An error occurred while deleting Program Studi')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Program Studi List</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Loading data...</p>
          </div>
        ) : prodis.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No Program Studi data yet
          </p>
        ) : (
          <div className="space-y-3">
            {prodis.map((prodi) => (
              <div
                key={prodi.id}
                className="border rounded-lg p-4 hover:shadow-sm transition-all"
              >
                {editingId === prodi.id ? (
                  // Edit Mode
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-gray-700">Code</label>
                        <Input
                          value={editData.code || ''}
                          onChange={(e) =>
                            setEditData({ ...editData, code: e.target.value })
                          }
                          placeholder="IF"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-700">Name *</label>
                        <Input
                          value={editData.nama || ''}
                          onChange={(e) =>
                            setEditData({ ...editData, nama: e.target.value })
                          }
                          required
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-gray-700">Level *</label>
                        <select
                          value={editData.jenjang || ''}
                          onChange={(e) =>
                            setEditData({ ...editData, jenjang: e.target.value })
                          }
                          className="w-full px-3 py-2 border rounded-md text-sm mt-1"
                        >
                          <option value="D3">D3</option>
                          <option value="D4">D4</option>
                          <option value="S1">S1</option>
                          <option value="S2">S2</option>
                          <option value="S3">S3</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-700">Status *</label>
                        <select
                          value={editData.status ? 'true' : 'false'}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              status: e.target.value === 'true',
                            })
                          }
                          className="w-full px-3 py-2 border rounded-md text-sm mt-1"
                        >
                          <option value="true">Active</option>
                          <option value="false">Inactive</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        onClick={() => handleSaveEdit(prodi.id)}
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
                      <div className="flex items-center gap-2 flex-wrap">
                        {prodi.code && (
                          <Badge variant="outline" className="font-mono text-xs">
                            {prodi.code}
                          </Badge>
                        )}
                        <h3 className="font-semibold text-base">
                          {prodi.nama}
                        </h3>
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {prodi.jenjang}
                        </Badge>
                        <Badge 
                          variant={prodi.status ? 'default' : 'secondary'}
                          className={prodi.status ? 'bg-green-600' : ''}
                        >
                          {prodi.status ? 'Active' : 'Inactive'}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          Created: {new Date(prodi.createdAt).toLocaleDateString('id-ID')}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-shrink-0">
                      <Button
                        size="sm"
                        onClick={() => handleEdit(prodi)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white"
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(prodi.id, prodi.nama)}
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
